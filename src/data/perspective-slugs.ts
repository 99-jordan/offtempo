/** Short slugs from earlier builds → canonical public URLs */
export const PERSPECTIVE_SLUG_ALIASES: Record<string, string> = {
  "better-than-the-internet": "your-business-is-better-than-the-internet-makes-it-look",
  "found-vs-understood": "being-found-is-no-longer-the-same-as-being-understood",
  "five-stars-trust": "five-stars-arent-a-trust-strategy",
  "diagnosis-not-redesign": "your-website-doesnt-need-a-redesign-it-needs-a-diagnosis",
  "referral-isnt-the-sale": "the-referral-isnt-the-sale",
  "wrong-attention": "more-traffic-wont-fix-the-wrong-attention",
  "contact-page-confidence": "your-contact-page-is-where-confidence-goes-to-die",
  "authority-not-blog": "another-blog-post-wont-make-you-an-authority",
};

export function resolvePerspectiveSlug(slug: string): string {
  return PERSPECTIVE_SLUG_ALIASES[slug] ?? slug;
}
