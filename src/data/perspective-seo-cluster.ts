import type {
  PerspectiveArticle,
  PerspectiveCategory,
  PerspectiveIndexVariant,
  PerspectiveLayout,
  PerspectiveSource,
  PerspectiveStatus,
} from "@/data/perspectives-types";

type ClusterSeed = {
  slug: string;
  category: PerspectiveCategory;
  status: PerspectiveStatus;
  indexVariant: PerspectiveIndexVariant;
  layout: PerspectiveLayout;
  publishedAt: string | null;
  readMinutes: number;
  title: string;
  titleSecondary?: string;
  standfirst?: string;
  dek: string;
  sources: readonly PerspectiveSource[];
};

function entry(publishOrder: number, series: string, partial: ClusterSeed): PerspectiveArticle {
  return { ...partial, seriesNumber: series, publishOrder };
}

/** SEO library — four OffTempo product clusters */
export const SEO_CLUSTER_ARTICLES: PerspectiveArticle[] = [
  entry(12, "12", {
    slug: "seo-vs-aeo-vs-geo-what-actually-matters-in-2026",
    category: "Digital Growth & AI Search",
    status: "published",
    indexVariant: "hero",
    layout: "ledger",
    publishedAt: "2026-11-05",
    readMinutes: 11,
    title: "SEO vs AEO vs GEO: What Actually Matters for AI Search in 2026?",
    standfirst:
      "Search has acquired a new collection of acronyms. The evidence points to something less dramatic — and more useful.",
    dek:
      "SEO, AEO and GEO are increasingly used to describe search visibility in the AI era. Here's what the evidence says businesses should focus on.",
    sources: [
      {
        title: "Google Search Central — AI features and SEO fundamentals",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
      },
      {
        title: "Pew Research Center — AI summaries and click behaviour (July 2025)",
        url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
      },
      {
        title: "6sense — 2026 B2B Buyer Experience Report (European edition)",
        url: "https://6sense.com/science-of-b2b/2026-b2b-buyer-experience-report-european-edition",
      },
    ],
  }),
  entry(13, "13", {
    slug: "your-crm-isnt-your-sales-system",
    category: "Sales & Pipeline",
    status: "published",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: "2026-11-06",
    readMinutes: 10,
    title: "Your CRM Isn't Your Sales System",
    standfirst:
      "A CRM can be perfectly configured while your sales process is completely broken. That distinction matters.",
    dek:
      "A CRM stores customer information. A sales system turns leads into customers. Learn the difference — and what a working sales pipeline actually needs.",
    sources: [
      {
        title: "Salesforce — State of Sales (2026)",
        url: "https://www.salesforce.com/resources/research-reports/state-of-sales/",
      },
      {
        title: "McKinsey — B2B Pulse (2026)",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
      },
      {
        title: "Harvard Business Review — Lead response time research",
        url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
      },
    ],
  }),
  entry(14, "14", {
    slug: "why-buyers-decide-who-they-trust-before-they-speak-to-sales",
    category: "Brand & Positioning",
    status: "published",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: "2026-11-09",
    readMinutes: 10,
    title: "Why Buyers Decide Who They Trust Before They Speak to Sales",
    standfirst:
      "By the time a prospect speaks to your sales team, a surprising amount of the decision may already have happened.",
    dek:
      "Modern B2B buyers form vendor preferences long before contacting sales. Research from 6sense, Forrester and Ehrenberg-Bass explains what this means for brand and marketing.",
    sources: [
      {
        title: "6sense — 2026 European Buyer Experience Report",
        url: "https://6sense.com/science-of-b2b/2026-b2b-buyer-experience-report-european-edition",
      },
      {
        title: "Forrester — B2B buyer behaviour research",
        url: "https://www.forrester.com/blogs/category/b2b-marketing/",
      },
      {
        title: "B2B Institute — Mental availability and Category Entry Points",
        url: "https://www.b2binstitute.com/",
      },
    ],
  }),
  entry(15, "15", {
    slug: "service-business-positioning",
    category: "Brand & Positioning",
    status: "published",
    indexVariant: "stack",
    layout: "spread",
    publishedAt: "2026-11-10",
    readMinutes: 10,
    title: "How to Position a Service Business Without Sounding Like Everyone Else",
    standfirst:
      "Why better positioning starts with commercial decisions, not better adjectives.",
    dek:
      "Why so many service businesses sound identical, what research reveals about differentiation, and how to build positioning around genuine commercial value.",
    sources: [
      {
        title: "LinkedIn — Management Consulting Buyer Survey (2024)",
        url: "https://business.linkedin.com/advertise/resources/stand-out-from-the-crowd",
      },
      {
        title: "Wynter — B2B Vendor Differentiation Survey (2026)",
        url: "https://wynter.com/research/b2b-vendor-differentiation-survey",
      },
      {
        title: "Hinge Research Institute — High Growth Study",
        url: "https://hingemarketing.com/blog/story/high-growth-study-2025-insights-into-todays-best-performing-firms",
      },
    ],
  }),
  entry(16, "16", {
    slug: "marketing-attribution-service-businesses",
    category: "Marketing Engine",
    status: "published",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: "2026-11-11",
    readMinutes: 10,
    title: "Which Marketing Channel Actually Works? Your Dashboard Can't Answer That Alone",
    standfirst:
      "Marketing attribution for service businesses — and why getting credit for a customer isn't the same as creating one.",
    dek:
      "Which marketing channels really work? Understand attribution, incrementality and the metrics that help service businesses make better marketing decisions.",
    sources: [
      {
        title: "Google Analytics — Attribution paths",
        url: "https://support.google.com/analytics/answer/10595568?hl=en",
      },
      {
        title: "Google Ads — Conversion Lift",
        url: "https://support.google.com/google-ads/answer/12003020?hl=en-GB",
      },
      {
        title: "IPA — Making Effectiveness Work",
        url: "https://ipa.co.uk/knowledge/publications-reports/making-effectiveness-work",
      },
    ],
  }),
  entry(17, "17", {
    slug: "why-good-websites-lose-enquiries",
    category: "Digital Growth & AI Search",
    status: "published",
    indexVariant: "offset",
    layout: "column",
    publishedAt: "2026-11-12",
    readMinutes: 12,
    title: "Why Good Websites Lose Customers Before They Enquire",
    standfirst:
      "A website can be visually impressive, technically sound and still make the next step unnecessarily difficult.",
    dek:
      "A polished website can still lose valuable enquiries. Learn where service-business journeys break and how to diagnose mobile, navigation and form friction.",
    sources: [
      {
        title: "GOV.UK — Learning about users and their needs",
        url: "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs",
      },
      {
        title: "Nielsen Norman Group — Ten usability heuristics",
        url: "https://www.nngroup.com/articles/ten-usability-heuristics/",
      },
      {
        title: "Google web.dev — Web Vitals",
        url: "https://web.dev/articles/vitals",
      },
    ],
  }),
  entry(18, "18", {
    slug: "what-makes-a-sales-proposal-win",
    category: "Sales & Pipeline",
    status: "published",
    indexVariant: "hero",
    layout: "spread",
    publishedAt: "2026-11-13",
    readMinutes: 11,
    title: "What Actually Makes a Sales Proposal Win?",
    standfirst:
      "The document that wins a project is rarely the one that says the most. It is the one that makes the decision easier to defend.",
    dek:
      "A strong sales proposal helps buyers compare options, agree on scope and justify a decision. Learn how to write one that makes the choice easier.",
    sources: [
      {
        title: "Gartner — B2B buyer team conflict in decisions (2025)",
        url: "https://www.gartner.com/en/newsroom/press-releases/2025-05-07-gartner-sales-survey-finds-74-percent-of-b2b-buyer-teams-demonstrate-unhealthy-conflict-during-the-decision-process",
      },
      {
        title: "GOV.UK — Assessing competitive tenders",
        url: "https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html",
      },
      {
        title: "Responsive / APMP — State of Strategic Response Management (2025)",
        url: "https://www.responsive.io/news/srm-report-2025",
      },
    ],
  }),
  entry(19, "19", {
    slug: "hidden-cost-inconsistent-marketing",
    category: "Marketing Engine",
    status: "published",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: "2026-11-10",
    readMinutes: 9,
    title: "The Hidden Cost of Inconsistent Marketing",
    standfirst:
      "The expensive part isn't always the week you didn't post. Sometimes it's the work that never got finished, distributed, followed up or used again.",
    dek:
      "Sporadic marketing costs more than missed posts. Learn how broken workflows waste useful work, and build a sustainable marketing rhythm for your business.",
    sources: [
      {
        title: "Content Marketing Institute — B2B Content Marketing Trends (2025)",
        url: "https://contentmarketinginstitute.com/b2b-research/b2b-content-marketing-trends-research-2025",
      },
      {
        title: "Gartner — CMO strategic dysfunction survey (2025)",
        url: "https://www.gartner.com/en/newsroom/press-releases/2025-03-25-gartner-survey-reveals-84-percent-of-cmos-report-high-levels-of-strategic-dysfunction",
      },
      {
        title: "Google — Creating helpful, people-first content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
    ],
  }),
  entry(20, "20", {
    slug: "what-customers-pay-more-for",
    category: "Brand & Positioning",
    status: "published",
    indexVariant: "offset",
    layout: "spread",
    publishedAt: "2026-11-11",
    readMinutes: 10,
    title: "What Customers Will Actually Pay More For",
    standfirst:
      "Your customer doesn't see the effort that went into a service. They see the problem they expect it to solve, the uncertainty around the result and the alternatives available to them.",
    dek:
      "What makes a service worth a higher price? Explore buyer value, risk, outcomes and practical ways to test willingness to pay without guessing.",
    sources: [
      {
        title: "Bain — B2B Elements of Value",
        url: "https://media.bain.com/b2b-eov/",
      },
      {
        title: "Journal of the Academy of Marketing Science — Value-based pricing research (2025)",
        url: "https://doi.org/10.1057/s41272-025-00530-z",
      },
      {
        title: "Blue Ridge Partners — Professional services pricing (2026)",
        url: "https://www.blueridgepartners.com/insights/professional-services-firms-have-been-losing-ground-on-pricing-since-2023/",
      },
    ],
  }),
  entry(21, "21", {
    slug: "website-accessibility-for-businesses",
    category: "Digital Growth & AI Search",
    status: "published",
    indexVariant: "stack",
    layout: "column",
    publishedAt: "2026-11-12",
    readMinutes: 12,
    title: "What Makes a Website Accessible",
    titleSecondary: "— and Why Businesses Should Care",
    standfirst:
      "The problem with an inaccessible website isn't simply that somebody finds it inconvenient. It's that the business has designed a way of doing things that some people cannot use.",
    dek:
      "What makes a website accessible? Understand WCAG 2.2, practical design decisions, UK legal duties and how to test a business website properly.",
    sources: [
      {
        title: "W3C — Web Content Accessibility Guidelines (WCAG) 2.2",
        url: "https://www.w3.org/TR/wcag/",
      },
      {
        title: "W3C WAI — Keyboard compatibility",
        url: "https://www.w3.org/WAI/perspective-videos/keyboard/",
      },
      {
        title: "GOV.UK — Understanding WCAG 2.2",
        url: "https://www.gov.uk/guidance/understanding-wcag-2-2",
      },
    ],
  }),
  entry(22, "22", {
    slug: "customer-retention-vs-acquisition-service-businesses",
    category: "Strategy",
    status: "published",
    indexVariant: "hero",
    layout: "ledger",
    publishedAt: "2026-11-13",
    readMinutes: 10,
    title: "The Case for Keeping Customers",
    titleSecondary: "Instead of Constantly Finding New Ones",
    standfirst:
      "New business gets the attention. The commercial value of the work that comes afterwards is much easier to overlook.",
    dek:
      "When is retaining a client more valuable than winning a new one? Explore customer lifetime value, churn, repeat business and the economics of service delivery.",
    sources: [
      {
        title: "Bain & Company — Prescription for cutting costs",
        url: "https://www.bain.com/insights/prescription-for-cutting-costs/",
      },
      {
        title: "Harvard Business Review — The value of keeping the right customers",
        url: "https://hbr.org/2014/10/the-value-of-keeping-the-right-customers",
      },
      {
        title: "McKinsey — Next in personalisation (2025)",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/next-in-personalization-2025",
      },
    ],
  }),
  entry(23, "23", {
    slug: "b2b-email-marketing-what-works",
    category: "Marketing Engine",
    status: "published",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: "2026-11-14",
    readMinutes: 11,
    title: "B2B Email Marketing:",
    titleSecondary: "What Still Works and What Doesn't",
    standfirst:
      "Email is useful when it earns a place in someone's working day. A bigger list, a clever subject line and a weekly send are not substitutes for that.",
    dek:
      "A practical look at B2B email marketing in 2026: relevance, UK consent rules, deliverability, segmentation and the metrics worth trusting.",
    sources: [
      {
        title: "ICO — PECR electronic mail marketing rules",
        url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/how-do-we-comply-with-the-pecr-electronic-mail-marketing-rules/",
      },
      {
        title: "ICO — Planning direct marketing",
        url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/direct-marketing-guidance/plan-direct-marketing/",
      },
      {
        title: "Validity — Email deliverability benchmark (2025)",
        url: "https://www.validity.com/resource-center/reports/2025-email-deliverability-benchmark/",
      },
    ],
  }),
  entry(24, "24", {
    slug: "lead-response-time-research",
    category: "Sales & Pipeline",
    status: "published",
    indexVariant: "stack",
    layout: "column",
    publishedAt: "2026-11-16",
    readMinutes: 10,
    title: "What the Research Actually Says About Lead Response Time",
    standfirst:
      "The five-minute rule has a real source. It also has limitations that rarely survive the sales pitch.",
    dek:
      "Does responding in five minutes really win more leads? We trace the original research and show service businesses how to build a better response system.",
    sources: [
      {
        title: "Harvard Business Review — The Short Life of Online Sales Leads",
        url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
      },
      {
        title: "InsideSales.com / MIT — Lead Response Management Study",
        url: "https://25649.fs1.hubspotusercontent-na2.net/hub/25649/file-13535879-pdf/docs/mit_study.pdf",
      },
      {
        title: "Workato — B2B lead response time study",
        url: "https://www.workato.com/the-connector/lead-response-time-study/",
      },
    ],
  }),
  entry(25, "25", {
    slug: "map-search-intent-service-pages",
    category: "Digital Growth & AI Search",
    status: "published",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: "2026-11-17",
    readMinutes: 10,
    title: "How to Map Search Intent to Your Service Pages",
    standfirst:
      "The most useful SEO question is not \u201cHow many keywords can we rank for?\u201d It's \u201cWhich page would actually help this person make their next decision?\u201d",
    dek:
      "Which searches need a service page, which need an article, and how to avoid overlapping content. A practical search-intent map for service businesses.",
    sources: [
      {
        title: "Google Search Central — SEO Starter Guide",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
      {
        title: "Google Search Central — Creating helpful, reliable, people-first content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
      {
        title: "Google Search Central — Link best practices",
        url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
      },
      {
        title: "Google Search Central — Influencing title links",
        url: "https://developers.google.com/search/docs/appearance/title-link",
      },
      {
        title: "Google Search Central — What is URL canonicalization",
        url: "https://developers.google.com/search/docs/crawling-indexing/canonicalization",
      },
      {
        title: "Google Search Central — Spam policies",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
      {
        title: "Google Search Console Help — Performance report filtering and comparison",
        url: "https://support.google.com/webmasters/answer/17011165?hl=en",
      },
      {
        title: "Ahrefs — Keyword diversification: cannibalization's good twin (February 2024)",
        url: "https://ahrefs.com/blog/multiple-rankings-study/",
      },
      {
        title: "Google Search Central — AI features and your website",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
      },
    ],
  }),
  entry(26, "26", {
    slug: "why-ranking-first-on-google-doesnt-guarantee-ai-visibility",
    category: "Digital Growth & AI Search",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 8,
    title: "Why Ranking #1 on Google Doesn't Guarantee AI Visibility",
    dek: "Rankings and citations are not the same signal in an AI-mediated search landscape.",
    sources: [],
  }),
  entry(27, "27", {
    slug: "how-to-build-a-sales-pipeline-for-a-service-business",
    category: "Sales & Pipeline",
    status: "forthcoming",
    indexVariant: "hero",
    layout: "spread",
    publishedAt: null,
    readMinutes: 9,
    title: "How to Build a Sales Pipeline for a Service Business",
    dek: "Stages, qualification and follow-up for businesses that sell expertise and delivery, not SKUs.",
    sources: [],
  }),
  entry(28, "28", {
    slug: "more-leads-wont-fix-a-broken-sales-process",
    category: "Sales & Pipeline",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 7,
    title: "More Leads Won't Fix a Broken Sales Process",
    dek: "When lead volume rises but revenue doesn't, the bottleneck is usually process — not traffic.",
    sources: [],
  }),
  entry(29, "29", {
    slug: "how-fast-should-you-follow-up-with-a-new-lead",
    category: "Sales & Pipeline",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "column",
    publishedAt: null,
    readMinutes: 6,
    title: "How Fast Should You Follow Up With a New Lead?",
    dek: "Response time, intent decay and what modern automation should — and shouldn't — own.",
    sources: [],
  }),
  entry(30, "30", {
    slug: "why-your-sales-pipeline-keeps-leaking-leads",
    category: "Sales & Pipeline",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: null,
    readMinutes: 8,
    title: "Why Your Sales Pipeline Keeps Leaking Leads",
    dek: "Where opportunities disappear between enquiry and decision — and how to see it in the data.",
    sources: [],
  }),
  entry(31, "31", {
    slug: "crm-automation-what-should-actually-be-automated",
    category: "Sales & Pipeline",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 7,
    title: "CRM Automation: What Should Actually Be Automated?",
    dek: "Automate clarity first. Rules worth encoding in a small-business CRM.",
    sources: [],
  }),
  entry(32, "32", {
    slug: "brand-positioning-vs-messaging-vs-offer",
    category: "Brand & Positioning",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "column",
    publishedAt: null,
    readMinutes: 8,
    title: "Brand Positioning vs Messaging vs Offer: What Actually Needs Fixing?",
    dek: "Three layers buyers confuse — and how to diagnose which one is blocking growth.",
    sources: [],
  }),
  entry(33, "33", {
    slug: "why-being-better-isnt-enough-if-nobody-remembers-you",
    category: "Brand & Positioning",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 8,
    title: "Why Being Better Isn't Enough if Nobody Remembers You",
    dek: "Mental availability, category entry points and B2B brand building that shows up before the RFP.",
    sources: [],
  }),
  entry(34, "34", {
    slug: "the-buyer-journey-starts-before-someone-visits-your-website",
    category: "Brand & Positioning",
    status: "forthcoming",
    indexVariant: "hero",
    layout: "spread",
    publishedAt: null,
    readMinutes: 8,
    title: "The Buyer Journey Starts Before Someone Visits Your Website",
    dek: "How buyers stay current on categories — and why always-on education beats campaign bursts.",
    sources: [],
  }),
  entry(35, "35", {
    slug: "how-b2b-brands-become-easy-to-remember-and-easy-to-buy",
    category: "Brand & Positioning",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 9,
    title: "How B2B Brands Become Easy to Remember — and Easy to Buy",
    dek: "Category Entry Point strategy in practical terms for founder-led businesses.",
    sources: [],
  }),
  entry(36, "36", {
    slug: "why-service-businesses-have-a-harder-job-winning-new-buyers",
    category: "Brand & Positioning",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "spread",
    publishedAt: null,
    readMinutes: 7,
    title: "Why Service Businesses Have a Harder Job Winning New Buyers",
    dek: "Intangibility, trust and the shortlist dynamics that favour visible specialists.",
    sources: [],
  }),
  entry(37, "37", {
    slug: "marketing-should-be-a-system-not-a-content-calendar",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "hero",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 9,
    title: "Marketing Should Be a System, Not a Content Calendar",
    dek: "Pipelines, measurement and ownership — why marketing breaks when it depends on inspiration.",
    sources: [],
  }),
  entry(38, "38", {
    slug: "your-marketing-problem-might-actually-be-a-systems-problem",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: null,
    readMinutes: 8,
    title: "Your Marketing Problem Might Actually Be a Systems Problem",
    dek: "When channels multiply but outcomes don't, look at handoffs — not hashtags.",
    sources: [],
  }),
  entry(39, "39", {
    slug: "ai-is-making-it-easier-to-produce-more-bad-marketing",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "column",
    publishedAt: null,
    readMinutes: 8,
    title: "AI Is Making It Easier to Produce More Bad Marketing",
    dek: "Volume without diagnosis creates noise. What high-performing teams do differently.",
    sources: [],
  }),
  entry(40, "40", {
    slug: "how-to-build-a-content-pipeline-that-doesnt-depend-on-inspiration",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 8,
    title: "How to Build a Content Pipeline That Doesn't Depend on Inspiration",
    dek: "Editorial rhythm, reusable frameworks and accountable production for small teams.",
    sources: [],
  }),
  entry(41, "41", {
    slug: "the-best-marketing-strategy-might-be-fixing-the-customer-journey-first",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: null,
    readMinutes: 8,
    title: "The Best Marketing Strategy Might Be Fixing the Customer Journey First",
    dek: "McKinsey's multi-channel buyer reality — and why journey repair beats campaign novelty.",
    sources: [],
  }),
  entry(42, "42", {
    slug: "why-marketing-and-sales-should-share-one-customer-journey",
    category: "Marketing Engine",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 8,
    title: "Why Marketing and Sales Should Share One Customer Journey",
    dek: "Alignment is not a slide deck. It's one map of how buyers actually move.",
    sources: [],
  }),
  entry(43, "43", {
    slug: "how-to-optimise-your-website-for-ai-search",
    category: "Digital Growth & AI Search",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 8,
    title: "How to Optimise Your Website for AI Search",
    dek: "Practical steps for AI search optimisation — grounded in Google's guidance and buyer behaviour research.",
    sources: [],
  }),
  entry(44, "44", {
    slug: "ai-overviews-are-changing-search-what-should-businesses-do",
    category: "Digital Growth & AI Search",
    status: "forthcoming",
    indexVariant: "rail",
    layout: "column",
    publishedAt: null,
    readMinutes: 8,
    title: "AI Overviews Are Changing Search. What Should Businesses Actually Do?",
    dek: "What Pew, Semrush and Google suggest about adapting when AI summaries appear in search results.",
    sources: [],
  }),
  entry(45, "45", {
    slug: "how-to-get-your-business-cited-by-chatgpt-and-ai-search",
    category: "Digital Growth & AI Search",
    status: "forthcoming",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: null,
    readMinutes: 9,
    title: "How to Get Your Business Cited by ChatGPT and AI Search",
    dek: "How to become a source worth citing — without speculative GEO tricks.",
    sources: [],
  }),
  entry(46, "46", {
    slug: "does-schema-help-ai-search-what-the-evidence-says",
    category: "Digital Growth & AI Search",
    status: "forthcoming",
    indexVariant: "stack",
    layout: "spread",
    publishedAt: null,
    readMinutes: 7,
    title: "Does Schema Help AI Search? What the Evidence Actually Says",
    dek: "Structured data, visible content and what Google says about AI discoverability.",
    sources: [],
  }),
];