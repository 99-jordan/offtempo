import { resolvePerspectiveSlug } from "@/data/perspective-slugs";
import { SEO_CLUSTER_ARTICLES } from "@/data/perspective-seo-cluster";

export type {
  PerspectiveArticle,
  PerspectiveCategory,
  PerspectiveIndexVariant,
  PerspectiveLayout,
  PerspectiveSource,
  PerspectiveStatus,
} from "@/data/perspectives-types";

import type { PerspectiveArticle } from "@/data/perspectives-types";

const LEGACY_PERSPECTIVES: readonly PerspectiveArticle[] = [
  {
    slug: "your-business-is-better-than-the-internet-makes-it-look",
    seriesNumber: "01",
    category: "Presence",
    status: "published",
    indexVariant: "hero",
    layout: "spread",
    publishedAt: "2026-10-06",
    readMinutes: 5,
    publishOrder: 1,
    title: "Your Business Is Better Than the Internet Makes It Look",
    standfirst:
      "You've spent years building something good. Why does the internet make it look so ordinary?",
    dek:
      "Capability outruns representation more often than owners admit — and buyers are forming a view before you get to speak.",
    sources: [
      {
        title: "6sense — 2025 B2B Buyer Experience Report",
        url: "https://6sense.com/science-of-b2b/buyer-experience-report-2025/",
      },
      {
        title: "G2 — 2026 Buyer Behavior Report",
        url: "https://sell.g2.com/2026-buyer-behavior-report",
      },
      {
        title:
          "Reddit, r/smallbusiness — Do you think a website is still necessary for small businesses today? (December 2025)",
        url: "https://www.reddit.com/r/smallbusiness/comments/1pr3gwt/do_you_think_a_website_is_still_necessary_for/",
      },
    ],
  },
  {
    slug: "being-found-is-no-longer-the-same-as-being-understood",
    seriesNumber: "02",
    category: "Search & AI",
    status: "published",
    indexVariant: "offset",
    layout: "ledger",
    publishedAt: "2026-10-27",
    readMinutes: 5,
    publishOrder: 5,
    title: "Being Found Is No Longer the Same as Being Understood",
    standfirst:
      "You can rank on Google, appear in an AI answer, and still lose the customer. Welcome to a more complicated version of being visible.",
    dek: "Visibility gets you considered. Clarity gives people a reason to keep considering you.",
    sources: [
      {
        title:
          "Pew Research Center — Google users are less likely to click when an AI summary appears (July 2025)",
        url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
      },
      {
        title: "Google Search Central — Updated generative search guidance (May 2026)",
        url: "https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing",
      },
      {
        title: "G2 — 2026 Buyer Behavior Report",
        url: "https://sell.g2.com/2026-buyer-behavior-report",
      },
      {
        title: "Reddit, r/DigitalMarketing — Clients asking about AI visibility (May 2026)",
        url: "https://www.reddit.com/r/DigitalMarketing/comments/1tgn2ek/anyone_else_notice_clients_are_suddenly_asking/",
      },
      {
        title: "Reddit, r/DigitalMarketing — Problems measuring AI search visibility (May 2026)",
        url: "https://www.reddit.com/r/DigitalMarketing/comments/1t4ea97/nobody_can_actually_report_on_ai_search/",
      },
    ],
  },
  {
    slug: "five-stars-arent-a-trust-strategy",
    seriesNumber: "03",
    category: "Proof",
    status: "published",
    indexVariant: "rail",
    layout: "column",
    publishedAt: "2026-10-20",
    readMinutes: 5,
    publishOrder: 4,
    title: "Five Stars Aren't a Trust Strategy",
    standfirst:
      "Your customers love you. Your reviews are excellent. So why are prospective clients still unconvinced?",
    dek: "A reputation tells people you've done good work. Good proof helps them understand why that work matters to them.",
    sources: [
      {
        title: "BrightLocal — Local Consumer Review Survey (February 2026)",
        url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
      },
      {
        title:
          "How Online Reviews Affect Purchase Intention — Meta-analysis of 156 studies (2024)",
        url: "https://www.sciencedirect.com/science/article/pii/S2543925123000323",
      },
      {
        title: "CMA — Reviews guidance for businesses (updated August 2025)",
        url: "https://www.gov.uk/government/publications/reviews-and-social-media-endorsements-guidance-for-businesses-and-brands/reviews-guidance-for-businesses-and-agencies",
      },
      {
        title: "ASA / CAP — Fake consumer reviews (14 October 2026)",
        url: "https://www.asa.org.uk/advice-online/fake-consumer-reviews.html",
      },
      {
        title: "Reddit, r/AskUK — Concerns about apparently fake reviews (August 2026)",
        url: "https://www.reddit.com/r/AskUK/comments/1vm814y/do_i_just_get_over_the_fact_that_a_company_i_like/",
      },
    ],
  },
  {
    slug: "your-website-doesnt-need-a-redesign-it-needs-a-diagnosis",
    seriesNumber: "04",
    category: "Strategy",
    status: "published",
    indexVariant: "stack",
    layout: "spread",
    publishedAt: "2026-10-13",
    readMinutes: 4,
    publishOrder: 2,
    title: "Your Website Doesn't Need a Redesign.",
    titleSecondary: "It Needs a Diagnosis.",
    standfirst:
      "Before spending thousands replacing your website, make sure you know what the existing one is failing to do.",
    dek: "A new website is only progress when it solves an old problem.",
    sources: [
      {
        title: "Contentsquare — 2026 Digital Experience Benchmark Report",
        url: "https://contentsquare.com/guides/digital-experience-benchmark/",
      },
      {
        title:
          "Industrial Marketing Management — Training clients in digital marketing (2025, peer-reviewed)",
        url: "https://www.sciencedirect.com/science/article/pii/S0019850125000732",
      },
      {
        title: "Reddit, r/smallbusiness — Website necessity (December 2025)",
        url: "https://www.reddit.com/r/smallbusiness/comments/1pr3gwt/do_you_think_a_website_is_still_necessary_for/",
      },
      {
        title: "Reddit, r/Businessowners — What prompted established businesses to redesign? (October 2026)",
        url: "https://www.reddit.com/r/Businessowners/comments/1x4czmc/business_owners_who_were_already_making/",
      },
    ],
  },
  {
    slug: "the-referral-isnt-the-sale",
    seriesNumber: "05",
    category: "Buyer behaviour",
    status: "published",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: "2026-10-16",
    readMinutes: 4,
    publishOrder: 3,
    title: "The Referral Isn't the Sale",
    standfirst:
      "Someone recommending your business is a brilliant start. What happens when the person they recommended you to looks you up?",
    dek: "Word of mouth opens the door. What people find next helps determine whether they walk through it.",
    sources: [
      {
        title: "6sense — 2025 B2B Buyer Experience Report",
        url: "https://6sense.com/science-of-b2b/buyer-experience-report-2025/",
      },
      {
        title:
          "Industrial Marketing Management — Signalling trust: supplier communication and B2B SME engagement (July 2025)",
        url: "https://www.sciencedirect.com/science/article/pii/S0019850125000926",
      },
      {
        title: "Reddit, r/smallbusiness — Website necessity and word of mouth (December 2025)",
        url: "https://www.reddit.com/r/smallbusiness/comments/1pr3gwt/do_you_think_a_website_is_still_necessary_for/",
      },
    ],
  },
  {
    slug: "more-traffic-wont-fix-the-wrong-attention",
    seriesNumber: "06",
    category: "Performance",
    status: "published",
    indexVariant: "offset",
    layout: "spread",
    publishedAt: "2026-11-03",
    readMinutes: 4,
    publishOrder: 6,
    title: "More Traffic Won't Fix the Wrong Attention",
    standfirst:
      "Your website numbers are going up. Your enquiries aren't. Maybe the problem isn't how many people you're reaching.",
    dek: "Attention is an opportunity. It is not an outcome.",
    sources: [
      {
        title: "Contentsquare — 2026 Digital Experience Benchmark",
        url: "https://contentsquare.com/guides/digital-experience-benchmark/",
      },
      {
        title: "Contentsquare — Engagement and visitor intent in 2026",
        url: "https://contentsquare.com/guides/digital-experience-benchmark/engagement/",
      },
      {
        title: "Reddit, r/smallbusiness — Strong traffic but disappointing sales (April 2026)",
        url: "https://www.reddit.com/r/smallbusiness/comments/1sq1nke/am_i_missing_something/",
      },
    ],
  },
  {
    slug: "your-contact-page-is-where-confidence-goes-to-die",
    seriesNumber: "07",
    category: "Conversion",
    status: "published",
    indexVariant: "stack",
    layout: "column",
    publishedAt: "2026-11-10",
    readMinutes: 4,
    publishOrder: 7,
    title: "Your Contact Page Is Where Confidence Goes to Die",
    standfirst:
      "Someone has read your website, considered your services and decided to get in touch. Don't make the final step feel like another obstacle.",
    dek:
      "Someone who has decided to contact your business shouldn't have to work out how your business wants to be contacted.",
    sources: [
      {
        title: "Baymard Institute — How to Reduce Cart Abandonment (2026)",
        url: "https://baymard.com/blog/reduce-cart-abandonment",
      },
      {
        title: "W3C Web Accessibility Initiative — Form instructions",
        url: "https://www.w3.org/WAI/tutorials/forms/instructions/",
      },
      {
        title: "GOV.UK Service Manual — Structuring forms",
        url: "https://www.gov.uk/service-manual/design/form-structure",
      },
      {
        title: "Reddit, r/webdesign — Contact-form spam (April 2025)",
        url: "https://www.reddit.com/r/webdesign/comments/1jxo1cz",
      },
    ],
  },
  {
    slug: "another-blog-post-wont-make-you-an-authority",
    seriesNumber: "08",
    category: "Authority",
    status: "published",
    indexVariant: "rail",
    layout: "ledger",
    publishedAt: "2026-10-29",
    readMinutes: 5,
    publishOrder: 8,
    title: "Another Blog Post Won't Make You an Authority",
    standfirst:
      "The internet doesn't need another company explaining five reasons why its industry is important. It needs businesses with something worth saying.",
    dek: "Don't publish to prove your business is active. Publish to show why your business is worth listening to.",
    sources: [
      {
        title: "Edelman & LinkedIn — 2025 B2B Thought Leadership Impact Report",
        url: "https://www.edelman.com/expertise/Business-Marketing/2025-b2b-thought-leadership-report",
      },
      {
        title: "Google Search Central — Updated guidance for generative AI search (May 2026)",
        url: "https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing",
      },
      {
        title: "Google — Creating helpful, reliable, people-first content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
      {
        title: "Reddit, r/SEO — AI content becoming generic (June 2026)",
        url: "https://www.reddit.com/r/SEO/comments/1u1aykw/anyone_else_feel_like_their_content_marketing_is/",
      },
    ],
  },
  {
    slug: "the-most-expensive-words-in-marketing-weve-always-done-it-this-way",
    seriesNumber: "09",
    category: "Strategy",
    status: "published",
    indexVariant: "rail",
    layout: "spread",
    publishedAt: "2026-10-28",
    readMinutes: 5,
    publishOrder: 9,
    title: 'The Most Expensive Words in Marketing:',
    titleSecondary: '"We\'ve Always Done It This Way."',
    standfirst:
      "Familiar tactics feel safe. That comfort is often what keeps the real problem off the table.",
    dek: "Before you add budget, ask whether you're defending a habit or solving a problem.",
    sources: [
      {
        title: "Harvard Business Review — Leaders as Decision Architects (May 2015)",
        url: "https://hbr.org/2015/05/leaders-as-decision-architects",
      },
      {
        title: "Harvard Business Review — The Status Quo Is Risky, Too (May 2014)",
        url: "https://hbr.org/2014/05/the-status-quo-is-risky-too",
      },
      {
        title: "McKinsey — The state of organizations 2023: Ten shifts transforming organizations",
        url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-state-of-organizations-2023",
      },
      {
        title: "Reddit, r/smallbusiness — Marketing spend without results (discussion thread)",
        url: "https://www.reddit.com/r/smallbusiness/search/?q=marketing%20not%20working",
      },
    ],
  },
  {
    slug: "the-best-idea-in-the-room-might-be-the-one-nobody-heard",
    seriesNumber: "10",
    category: "Buyer behaviour",
    status: "published",
    indexVariant: "stack",
    layout: "ledger",
    publishedAt: "2026-10-23",
    readMinutes: 5,
    publishOrder: 10,
    title: "The Best Idea in the Room Might Be the One Nobody Heard",
    standfirst:
      "The loudest voice in the meeting isn't always the most informed. Often it is simply the most comfortable speaking.",
    dek: "Hierarchy and habit decide what gets aired long before anyone judges whether it's right.",
    sources: [
      {
        title: "Google re:Work — Guide: Understand team effectiveness (Project Aristotle)",
        url: "https://rework.withgoogle.com/guides/understanding-team-effectiveness/",
      },
      {
        title: "Harvard Business Review — How to Speak Up When It Matters (May 2022)",
        url: "https://hbr.org/2022/05/how-to-speak-up-when-it-matters",
      },
      {
        title: "Reddit, r/Leadership — Frontline ideas ignored by management (discussion search)",
        url: "https://www.reddit.com/r/leadership/search/?q=ideas%20ignored",
      },
    ],
  },
  {
    slug: "your-marketing-isnt-broken-your-assumptions-might-be",
    seriesNumber: "11",
    category: "Strategy",
    status: "published",
    indexVariant: "offset",
    layout: "column",
    publishedAt: "2026-10-22",
    readMinutes: 5,
    publishOrder: 11,
    title: "Your Marketing Isn't Broken.",
    titleSecondary: "Your Assumptions Might Be.",
    standfirst:
      "When results disappoint, the first instinct is to change the channel. The second should be to question what you believed was true.",
    dek: "Diagnosis starts with what you take for granted — not with what you haven't tried yet.",
    sources: [
      {
        title: "Gartner — 2024 CMO Spend and Strategy Survey (press release, May 2024)",
        url: "https://www.gartner.com/en/newsroom/press-releases/2024-05-13-gartner-2024-cmo-spend-survey",
      },
      {
        title: "Contentsquare — Digital Experience Benchmark Report 2024",
        url: "https://contentsquare.com/digital-experience-benchmark/",
      },
      {
        title: "Reddit, r/marketing — Wrong assumptions about what customers want (discussion search)",
        url: "https://www.reddit.com/r/marketing/search/?q=wrong%20assumptions",
      },
    ],
  },
];

export const PERSPECTIVES: readonly PerspectiveArticle[] = [
  ...LEGACY_PERSPECTIVES,
  ...SEO_CLUSTER_ARTICLES,
];

export function getPerspective(slug: string): PerspectiveArticle | undefined {
  const id = resolvePerspectiveSlug(slug);
  return PERSPECTIVES.find((item) => item.slug === id);
}

export function listPerspectives(): PerspectiveArticle[] {
  return [...PERSPECTIVES].sort((a, b) => a.publishOrder - b.publishOrder);
}

export function publishedPerspectives(): PerspectiveArticle[] {
  return listPerspectives().filter((item) => item.status === "published");
}
