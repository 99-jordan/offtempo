import betterThanInternet from "@/content/perspectives/better-than-the-internet.md?raw";
import foundVsUnderstood from "@/content/perspectives/found-vs-understood.md?raw";
import fiveStarsTrust from "@/content/perspectives/five-stars-trust.md?raw";
import diagnosisNotRedesign from "@/content/perspectives/diagnosis-not-redesign.md?raw";
import referralIsntTheSale from "@/content/perspectives/referral-isnt-the-sale.md?raw";
import wrongAttention from "@/content/perspectives/wrong-attention.md?raw";
import contactPageConfidence from "@/content/perspectives/contact-page-confidence.md?raw";
import authorityNotBlog from "@/content/perspectives/authority-not-blog.md?raw";
import weveAlwaysDoneIt from "@/content/perspectives/weve-always-done-it-this-way.md?raw";
import bestIdeaNobodyHeard from "@/content/perspectives/best-idea-nobody-heard.md?raw";
import marketingAssumptions from "@/content/perspectives/marketing-assumptions-not-broken.md?raw";
import seoVsAeoGeo from "@/content/perspectives/seo-vs-aeo-vs-geo-what-actually-matters-in-2026.md?raw";
import crmNotSalesSystem from "@/content/perspectives/your-crm-isnt-your-sales-system.md?raw";
import buyersTrustBeforeSales from "@/content/perspectives/why-buyers-decide-who-they-trust-before-they-speak-to-sales.md?raw";
import serviceBusinessPositioning from "@/content/perspectives/service-business-positioning.md?raw";
import marketingAttribution from "@/content/perspectives/marketing-attribution-service-businesses.md?raw";
import websitesLoseEnquiries from "@/content/perspectives/why-good-websites-lose-enquiries.md?raw";
import salesProposalWin from "@/content/perspectives/what-makes-a-sales-proposal-win.md?raw";
import inconsistentMarketing from "@/content/perspectives/hidden-cost-inconsistent-marketing.md?raw";
import customersPayMore from "@/content/perspectives/what-customers-pay-more-for.md?raw";
import websiteAccessibility from "@/content/perspectives/website-accessibility-for-businesses.md?raw";
import retentionVsAcquisition from "@/content/perspectives/customer-retention-vs-acquisition-service-businesses.md?raw";
import b2bEmailMarketing from "@/content/perspectives/b2b-email-marketing-what-works.md?raw";
import leadResponseTime from "@/content/perspectives/lead-response-time-research.md?raw";
import searchIntentServicePages from "@/content/perspectives/map-search-intent-service-pages.md?raw";

import { resolvePerspectiveSlug } from "@/data/perspective-slugs";

const MARKDOWN: Record<string, string> = {
  "your-business-is-better-than-the-internet-makes-it-look": betterThanInternet,
  "being-found-is-no-longer-the-same-as-being-understood": foundVsUnderstood,
  "five-stars-arent-a-trust-strategy": fiveStarsTrust,
  "your-website-doesnt-need-a-redesign-it-needs-a-diagnosis": diagnosisNotRedesign,
  "the-referral-isnt-the-sale": referralIsntTheSale,
  "more-traffic-wont-fix-the-wrong-attention": wrongAttention,
  "your-contact-page-is-where-confidence-goes-to-die": contactPageConfidence,
  "another-blog-post-wont-make-you-an-authority": authorityNotBlog,
  "the-most-expensive-words-in-marketing-weve-always-done-it-this-way": weveAlwaysDoneIt,
  "the-best-idea-in-the-room-might-be-the-one-nobody-heard": bestIdeaNobodyHeard,
  "your-marketing-isnt-broken-your-assumptions-might-be": marketingAssumptions,
  "seo-vs-aeo-vs-geo-what-actually-matters-in-2026": seoVsAeoGeo,
  "your-crm-isnt-your-sales-system": crmNotSalesSystem,
  "why-buyers-decide-who-they-trust-before-they-speak-to-sales": buyersTrustBeforeSales,
  "service-business-positioning": serviceBusinessPositioning,
  "marketing-attribution-service-businesses": marketingAttribution,
  "why-good-websites-lose-enquiries": websitesLoseEnquiries,
  "what-makes-a-sales-proposal-win": salesProposalWin,
  "hidden-cost-inconsistent-marketing": inconsistentMarketing,
  "what-customers-pay-more-for": customersPayMore,
  "website-accessibility-for-businesses": websiteAccessibility,
  "customer-retention-vs-acquisition-service-businesses": retentionVsAcquisition,
  "b2b-email-marketing-what-works": b2bEmailMarketing,
  "lead-response-time-research": leadResponseTime,
  "map-search-intent-service-pages": searchIntentServicePages,
};

export function getPerspectiveMarkdown(slug: string): string | undefined {
  return MARKDOWN[resolvePerspectiveSlug(slug)];
}
