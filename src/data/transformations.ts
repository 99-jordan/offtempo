export type EvidencePoint = {
  /** Large status line with the visual authority of a statistic */
  status: string;
  detail: string;
};

export type ImpactStat = {
  /** Bold headline figure — e.g. "+47%" or "3.2×" */
  value: string;
  label: string;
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
  stats: readonly ImpactStat[];
  /** Founder-owned venture — quieter framing */
  ownVenture?: boolean;
};

/**
 * Evidence is rendered as stacked status|detail rows, so copy can vary
 * in length without breaking visual alignment across cards.
 */
export const TRANSFORMATIONS: readonly TransformationCase[] = [
  {
    id: "salt-atlas",
    name: "Salt Atlas",
    initials: "SX",
    category: "Marketplace / Travel / Partnerships",
    logo: "/client-logos/salt-atlas.png",
    fromClause: "From a surf travel marketplace with no partners",
    toClause: "to 45 live partners and six figures of booking interest in five weeks.",
    body: "I found where Salt Atlas could make money, then built the systems behind it: a partner network from zero, with sustainable surf operators internationally, and the sales engine to run it, from timed follow-ups and media permissions to a two-sided commission model. I led the marketing across the site, ads, Meta campaigns and social, and built the full front and back end. The platform has generated six figures of booking interest and its first commission.",
    evidence: [
      {
        status: "0 → 45 PARTNERS",
        detail: "International, sustainable partners signed in five weeks.",
      },
      {
        status: "6 FIGURES",
        detail: "Booking interest generated through the platform.",
      },
      {
        status: "SALES SYSTEM",
        detail: "Partner pipeline, follow-ups and commission model built from scratch.",
      },
      {
        status: "FIRST COMMISSION",
        detail: "The model works: the first commission has been earned.",
      },
    ],
    stats: [
      { value: "45", label: "Live partners signed, starting from zero" },
      { value: "6 figures", label: "Booking interest generated through the platform" },
      { value: "Full stack", label: "Platform front and back end, plus the marketing behind it" },
      { value: "5 weeks", label: "From first partner to first commission" },
    ],
  },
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
    stats: [
      { value: "Complete", label: "Brand identity and positioning rebuilt" },
      { value: "Refocused", label: "Commercial offer around real customer problems" },
      { value: "1", label: "Digital experience redesigned and developed" },
      { value: "Established", label: "Search and AI visibility foundations" },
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
    stats: [
      { value: "2", label: "Distinct service brands developed" },
      { value: "2", label: "Dedicated digital platforms" },
      { value: "Unified", label: "Brand architecture across both services" },
      { value: "Differentiated", label: "Market positioning for separate audiences" },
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
    stats: [
      {
        value: "4",
        label:
          "Art exhibitions, including alongside works by Banksy, Johnny Depp and established local artists",
      },
      {
        value: "One-of-a-kind",
        label: "Bespoke wearable art and original creations across multiple mediums",
      },
      { value: "Founded", label: "Independent brand and organic local creative community" },
      {
        value: "Organised",
        label:
          "Wellness events, artistic collaborations and first performance opportunities for emerging creatives",
      },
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
    stats: [
      { value: "2", label: "Functional MVPs developed" },
      { value: "1", label: "Website designed and built" },
      { value: "1st", label: "Brand partnership secured" },
      {
        value: "Established",
        label: "Product positioning, identity and digital launch presence",
      },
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
    stats: [
      { value: "International", label: "Brand reach expanded beyond the UK" },
      { value: "Developed", label: "Marketing strategy and creative direction" },
      { value: "Refined", label: "Unique selling proposition and brand positioning" },
      { value: "Strengthened", label: "Local community presence and engagement" },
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
    stats: [
      { value: "1st", label: "Dedicated website in development" },
      { value: "1", label: "Click-and-collect system in development" },
      {
        value: "Established",
        label: "Digital brand identity and online presence foundations",
      },
      {
        value: "Developed",
        label: "Customer journey connecting the café with online ordering",
      },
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
    stats: [
      { value: "1", label: "Consultancy proposition refocused" },
      { value: "1", label: "Digital experience rebuilt" },
      { value: "Simplified", label: "Complex AI capabilities into clear commercial services" },
      { value: "Strengthened", label: "Brand positioning, messaging and customer value" },
    ],
  },
] as const;
