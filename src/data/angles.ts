import { SITE } from "@/lib/site-config";

export type AngleSlug = "understand" | "demand" | "revenue" | "discovery";

export type AccordionId = "problem" | "approach" | "edge" | "process";

export type AnglePanel = {
  /** bold first sentence of "The problem we solve" */
  problemLead: string;
  problemBody: string;
  signsIntro: string;
  signs: readonly string[];
  approach: readonly string[];
  edge: readonly string[];
  process: readonly { step: string; body: string }[];
  /** credit line shown under "How we give you an edge" when it quotes outside data */
  edgeSource?: { label: string; href: string };
};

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
  panel: AnglePanel;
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
    panel: {
      problemLead: "Most offers don't fail on quality. They fail on clarity.",
      problemBody:
        "If a buyer can't tell in ten seconds what you sell, who it's for and why it's the better choice, they move on. The product is usually fine. The way it's packaged, priced and explained is what's costing you.",
      signsIntro: "It usually shows up as:",
      signs: [
        "People like the product, then don't buy it.",
        "Price is the first objection on every call.",
        "Your team describes the business three different ways.",
      ],
      approach: [
        "We start with the money, not the logo. What you sell, who actually buys it, what they pay and what they'd pay for next.",
        "From there we find the routes you aren't using yet: a new package, a new buyer, a new way to price. Then the brand, the message and the site all say the same thing.",
      ],
      edge: [
        "We find revenue routes, not just better wording. At Salt Atlas that meant building the commercial models behind 45 live partners.",
        "Strategy and build under one roof. The offer we define is the one that goes on your site and into your sales script.",
        "Founder to founder. You work with Jordan directly, not an account manager.",
      ],
      process: [
        { step: "Scan", body: "Run the Spectrum Scan across your product and offer." },
        { step: "Find", body: "Model the revenue routes hiding in the gaps." },
        { step: "Shape", body: "Offer, pricing and message, tested with real buyers." },
        { step: "Build", body: "Brand, site and sales material that all say the same thing." },
      ],
    },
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
    panel: {
      problemLead: "Busy marketing isn't the same as marketing that works.",
      problemBody:
        "A post every day, a campaign here, an agency there. Lots of activity, nothing you can repeat. The good months feel lucky and the quiet ones feel random.",
      signsIntro: "It usually shows up as:",
      signs: [
        "Leads arrive in waves you can't predict.",
        "Nobody knows which channel actually pays.",
        "Content gets made, posted, then goes nowhere.",
      ],
      approach: [
        "We pick the two or three channels your buyers actually use and build a system around them: what goes out, when, who makes it and where it sends people.",
        "Every piece points at the next step, so attention turns into conversations instead of likes.",
      ],
      edge: [
        "We built Salt Atlas's marketing from nothing: Meta campaigns, social, the site and partner outreach, run as one system.",
        "AI where it saves real time, like content workflows and repurposing, with the voice kept yours.",
        "Marketing is tied to sales from day one, so we measure enquiries and revenue, not reach.",
      ],
      process: [
        { step: "Audit", body: "What's running now, and what it really brings in." },
        { step: "Choose", body: "The channels and the message for each buyer." },
        { step: "Build", body: "Content pipeline, campaigns and outreach." },
        { step: "Measure", body: "Cut what doesn't work, double what does." },
      ],
    },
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
    panel: {
      problemLead: "Most lost sales aren't lost. They're forgotten.",
      problemBody:
        "Leads sit across inboxes, WhatsApp, spreadsheets and people's heads. Follow-ups slip, nobody owns the next step, and nobody can say what's really in the pipeline.",
      signsIntro: "It usually shows up as:",
      signs: [
        "Enquiries go cold before anyone replies.",
        "You can't say what next month's revenue will be.",
        "Every deal still runs through the founder.",
      ],
      approach: [
        "We build one clear journey from enquiry to customer: how leads come in, how they're qualified, who follows up and when, and what runs on its own.",
        "Then we write the scripts and sequences, so the team can sell without you on every call.",
      ],
      edge: [
        "We've sold it ourselves. At Salt Atlas Jordan built the partner sales system, with timed follow-ups and commission structures, that signed 45 live partners in five weeks.",
        "Built in the tools you already use where we can, rather than new software for the sake of it.",
        "The sales system matches the offer and the marketing, so what people hear on the call is what brought them in.",
      ],
      process: [
        { step: "Map", body: "Where every lead comes from, and where it drops." },
        { step: "Design", body: "Pipeline stages, ownership and follow-up rules." },
        { step: "Build", body: "CRM, automations, scripts and sequences." },
        { step: "Tighten", body: "Weekly numbers, and fix the step that leaks." },
      ],
    },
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
    panel: {
      problemLead: "Your next customer might never see your website. Their AI will.",
      problemBody:
        "Buyers now ask ChatGPT, Gemini and Claude who to choose. More and more, an AI agent does the research and the shortlist for them. If it can't read, trust and check your business, you're not on the list.",
      signsIntro: "It usually shows up as:",
      signs: [
        "You rank on Google but never come up in AI answers.",
        "AI gets your prices, services or location wrong.",
        "Your site looks good to people but tells machines very little.",
      ],
      approach: [
        "We build for two readers: the buyer, and the agent working for them.",
        "That means a fast, clear site; the facts an agent can check (prices, terms, proof, specs) on your own domain; structured data; and pages that answer the exact questions each buyer asks. Then we test what the AI models say about you, and fix what's wrong.",
      ],
      edge: [
        "We market to agents as well as people. In Profound's 2026 study of 1,781 AI shopping tasks, agents bought from the brand's own site 57% of the time when it gave concrete reasons to, while \"only 2 left\" pressure made them far less likely to recommend at all.",
        "We make you the clear answer for a specific buyer, not \"the best X\". In the same study, adding one buyer need, like a budget, changed which brand won in most categories.",
        "Design, build and search are done together from the start, not bolted on afterwards.",
      ],
      edgeSource: {
        label: "Figures: Profound, B2A marketing (2026)",
        href: "https://www.tryprofound.com/b2a-marketing#market-to-agents",
      },
      process: [
        { step: "Ask", body: "What the AI models say about you and your rivals today." },
        { step: "Fix", body: "Speed, structure, structured data and tracking." },
        { step: "Publish", body: "The checkable facts and the pages each buyer needs." },
        { step: "Retest", body: "Monthly, keeping every page current." },
      ],
    },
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