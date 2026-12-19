import { SITE } from "@/lib/site-config";

export type AngleSlug = "understand" | "demand" | "revenue" | "discovery";

export type AccordionId = "change" | "product" | "includes" | "outcome";

export type AngleHeadline = {
  before?: string;
  emphasis: string;
  after?: string;
};

export type AnglePage = {
  slug: AngleSlug;
  number: string;
  navLabel: string;
  changeTitle: string;
  changeBody: string;
  keyDeliverable: string;
  productName: string;
  headline: AngleHeadline;
  productTagline: string;
  productIntro: string;
  includesNote?: string;
  includes: readonly string[];
  outcome: string;
};

export const ANGLE_HASH_ALIASES: Record<string, AngleSlug> = {
  presence: "understand",
  positioning: "understand",
  understand: "understand",
  visibility: "demand",
  demand: "demand",
  marketing: "demand",
  conversion: "revenue",
  revenue: "revenue",
  sales: "revenue",
  discovery: "discovery",
  digital: "discovery",
  team: "revenue",
  intelligence: "revenue",
};

export function resolveAngleSlug(hash: string): AngleSlug {
  const raw = hash.replace(/^#/, "").trim().toLowerCase();
  if (raw === "understand" || raw === "demand" || raw === "revenue" || raw === "discovery") {
    return raw;
  }
  return ANGLE_HASH_ALIASES[raw] ?? "understand";
}

export const ANGLES: readonly AnglePage[] = [
  {
    slug: "understand",
    number: "01",
    navLabel: "Understand",
    changeTitle: "Make the business easier to understand",
    changeBody:
      "Clarify the offer, positioning, messaging and brand so customers quickly understand what you do, who it's for and why they should choose you.",
    keyDeliverable:
      "A sharper commercial identity that connects your brand, offer and customer experience.",
    productName: "Product & Offer",
    headline: { before: "Make the value", emphasis: "unmistakable." },
    productTagline: "Make what you sell easy to choose.",
    productIntro:
      "We clarify what you're selling, who it's for, how it should be positioned and how that translates into the way the company looks, sounds and communicates.",
    includes: [
      "Revenue routes",
      "Pricing & commercial models",
      "Offer architecture",
      "Brand positioning",
      "Messaging",
      "Brand identity",
      "Customer proposition",
      "Website messaging",
      "Commercial storytelling",
      "Brand guidelines",
    ],
    outcome:
      "A business people understand faster, remember more easily and have a clearer reason to choose.",
  },
  {
    slug: "demand",
    number: "02",
    navLabel: "Demand",
    changeTitle: "Build consistent demand",
    changeBody:
      "Create a modern marketing system that brings the right people into the business through content, outreach, search, partnerships and targeted campaigns.",
    keyDeliverable: "A repeatable acquisition engine rather than disconnected marketing activity.",
    productName: "Marketing Engine",
    headline: { before: "Build", emphasis: "consistent demand." },
    productTagline: "Attention that leads somewhere.",
    productIntro:
      "We design the channels, campaigns and content processes that consistently put the business in front of the right people.",
    includesNote:
      "The aim isn't to produce more content. It's to create a repeatable system that generates attention and moves people somewhere useful.",
    includes: [
      "Marketing strategy",
      "Content pipelines",
      "Organic social",
      "Founder-led content",
      "Email marketing",
      "Outreach systems",
      "Partnerships",
      "Lead-generation campaigns",
      "Campaign planning",
      "Content repurposing",
      "AI-assisted content workflows",
      "Measurement and iteration",
    ],
    outcome: "Attention that is deliberate, measured and connected to the commercial journey.",
  },
  {
    slug: "revenue",
    number: "04",
    navLabel: "Revenue",
    changeTitle: "Turn interest into revenue",
    changeBody:
      "Build the sales journey behind the marketing — lead capture, qualification, CRM, follow-up, pipeline stages, automation and ownership.",
    keyDeliverable:
      "A visible, organised sales pipeline that stops opportunities disappearing between enquiry and sale.",
    productName: "Sales System",
    headline: { before: "Turn interest into", emphasis: "revenue." },
    productTagline: "Turn interest into revenue you can see.",
    productIntro:
      "We build the infrastructure between someone showing interest and becoming a customer.",
    includesNote:
      "Instead of leads living across inboxes, spreadsheets, WhatsApp and people's heads, the business gets one clear journey: Lead → qualified → conversation → opportunity → customer.",
    includes: [
      "Lead capture",
      "CRM setup",
      "Sales pipeline design",
      "Qualification",
      "Follow-up systems",
      "Email sequences",
      "Call workflows",
      "Sales scripts",
      "Lead scoring",
      "Automations",
      "Ownership rules",
      "Reporting",
      "Customer handover",
    ],
    outcome: "Fewer dropped opportunities, better follow-up and a sales system that can actually scale.",
  },
  {
    slug: "discovery",
    number: "03",
    navLabel: "Discovery",
    changeTitle: "Build for how customers discover businesses now",
    changeBody:
      "Improve the website, search architecture, content and technical structure so the business can be understood by people, Google and AI-powered discovery platforms.",
    keyDeliverable:
      "A modern digital presence built for conversion, SEO, AI search and future discoverability.",
    productName: "Search & AI Discovery",
    headline: { before: "Built for", emphasis: "how discovery works now." },
    productTagline: "Be found wherever buyers look now.",
    productIntro:
      "We improve the website and the infrastructure behind it so the business can be understood by customers, search engines and AI systems.",
    includesNote:
      "This isn't SEO bolted onto a website afterwards. The site, content, structure and technical foundations are built to work together from the beginning.",
    includes: [
      "Website strategy",
      "Website design and development",
      "Conversion journeys",
      "Technical SEO",
      "On-page SEO",
      "Local SEO",
      "Search architecture",
      "Structured data",
      "AI / answer-engine optimisation",
      "Content architecture",
      "Landing pages",
      "Analytics",
      "Tracking",
      "Website automation",
      "AI integrations",
    ],
    outcome:
      "A business that is easier to find, easier to understand and easier to buy from — whether discovery begins through Google, social, AI or a direct recommendation.",
  },
] as const;

export function getAngle(slug: string | undefined): AnglePage | undefined {
  return ANGLES.find((angle) => angle.slug === slug);
}

export const ANGLE_SLUGS = ANGLES.map((angle) => angle.slug);

export const WAYS_TO_WORK = [
  {
    name: SITE.reviewOffer,
    title: "Find the revenue you can't see.",
    body: "We review your product, offer, marketing and sales against each other, then find and model the revenue routes hiding in the gaps.",
  },
  {
    name: SITE.transformationOffer,
    title: "Build it, product to sales.",
    body: "90 days to build your strongest route end to end, with a charter that sets what we deliver and the targets we work towards.",
  },
  {
    name: "OffTempo Sprint",
    title: "Fix one clearly defined problem.",
    body: "One outcome, tightly scoped — agreed after the Review when a single lever is the constraint.",
  },
  {
    name: "OffTempo Partner",
    title: "Keep improving the business.",
    body: "Ongoing strategic and hands-on support — for teams that want momentum without rebuilding the relationship every quarter.",
  },
] as const;

/** @deprecated Use WAYS_TO_WORK */
export const ENGAGEMENT = WAYS_TO_WORK;

export const CONNECT_COPY = {
  lead: "These products aren't four isolated services.",
  points: [
    "A positioning problem might require a new website.",
    "A lead-generation problem might actually be a sales follow-up problem.",
    "A marketing problem might be caused by an unclear offer.",
    "A CRM problem might expose a broken customer journey.",
  ],
  close:
    "That's why OffTempo starts with the business rather than the deliverable.",
  tagline: "Find the friction. Build the fix.",
} as const;