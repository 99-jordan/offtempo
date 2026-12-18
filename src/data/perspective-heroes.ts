import { resolvePerspectiveSlug } from "@/data/perspective-slugs";

export type PerspectiveHero = {
  src: string;
  alt: string;
  /** Photographer + license link (shown on article heroes when set) */
  credit?: string;
  creditUrl?: string;
  focal: string;
};

export const PERSPECTIVE_HEROES: Record<string, PerspectiveHero> = {
  /** 01 · Presence — capability vs representation; light on structure */
  "your-business-is-better-than-the-internet-makes-it-look": {
    src: "/perspectives/hero-01-better-than-internet.jpg",
    alt: "High-contrast brutalist concrete staircase in Barbican, London",
    credit: "Korhan Eser / Unsplash",
    creditUrl: "https://unsplash.com/photos/AKSWyihJhFk",
    focal: "50% 42%",
  },
  /** 02 · Search & AI — glass, reflection, being read at a distance */
  "being-found-is-no-longer-the-same-as-being-understood": {
    src: "/perspectives/hero-02-found-vs-understood.jpg",
    alt: "Black and white glass facade with curved reflections, London",
    credit: "Andrea De Santis / Unsplash",
    creditUrl: "https://unsplash.com/photos/VmQF29Ye-5A",
    focal: "55% 35%",
  },
  /** 03 · Proof — symmetry, corridor, credibility through repetition */
  "five-stars-arent-a-trust-strategy": {
    src: "/perspectives/hero-03-five-stars-trust.jpg",
    alt: "Symmetrical black and white architectural hallway receding into depth",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/LXxl2meq0ag",
    focal: "50% 45%",
  },
  /** 04 · Strategy — empty room, diagnosis before building */
  "your-website-doesnt-need-a-redesign-it-needs-a-diagnosis": {
    src: "/perspectives/hero-04-diagnosis-not-redesign.jpg",
    alt: "Sparse interior with light through a window — space before intervention",
    credit: "Pexels",
    creditUrl: "https://www.pexels.com/photo/5824907/",
    focal: "48% 40%",
  },
  /** 05 · Buyer behaviour — curved threshold, journey after referral */
  "the-referral-isnt-the-sale": {
    src: "/perspectives/hero-05-referral-isnt-the-sale.jpg",
    alt: "Brutalist curved concrete staircase at Tate Modern, London",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/SVZQZbOFQnA",
    focal: "52% 38%",
  },
  /** 06 · Performance — lines of attention, many paths, one vanishing point */
  "more-traffic-wont-fix-the-wrong-attention": {
    src: "/perspectives/hero-06-wrong-attention.jpg",
    alt: "Rail tracks and geometric lines receding in monochrome",
    credit: "Aniket Narula / Unsplash",
    creditUrl: "https://unsplash.com/photos/1G-IeY7L7G4",
    focal: "50% 55%",
  },
  /** 07 · Conversion — doorway, last step before entry */
  "your-contact-page-is-where-confidence-goes-to-die": {
    src: "/perspectives/hero-07-contact-page-confidence.jpg",
    alt: "Dark doorway and architectural entrance in black and white",
    credit: "Pexels",
    creditUrl: "https://www.pexels.com/photo/8134750/",
    focal: "50% 48%",
  },
  /** 08 · Authority — monumental facade, weight of reputation */
  "another-blog-post-wont-make-you-an-authority": {
    src: "/perspectives/hero-08-authority-not-blog.jpg",
    alt: "Brutalist concrete residential facade with balconies, London",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/ShffXM6u-jo",
    focal: "50% 30%",
  },
  "the-most-expensive-words-in-marketing-weve-always-done-it-this-way": {
    src: "/perspectives/hero-04-diagnosis-not-redesign.jpg",
    alt: "Sparse interior with light through a window — space before intervention",
    credit: "Pexels",
    creditUrl: "https://www.pexels.com/photo/5824907/",
    focal: "48% 40%",
  },
  "the-best-idea-in-the-room-might-be-the-one-nobody-heard": {
    src: "/perspectives/hero-05-referral-isnt-the-sale.jpg",
    alt: "Brutalist curved concrete staircase at Tate Modern, London",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/SVZQZbOFQnA",
    focal: "52% 38%",
  },
  "seo-vs-aeo-vs-geo-what-actually-matters-in-2026": {
    src: "/perspectives/hero-02-found-vs-understood.jpg",
    alt: "Glass facade with curved reflections — search and being read at a distance",
    credit: "Andrea De Santis / Unsplash",
    creditUrl: "https://unsplash.com/photos/VmQF29Ye-5A",
    focal: "55% 35%",
  },
  "your-crm-isnt-your-sales-system": {
    src: "/perspectives/hero-04-diagnosis-not-redesign.jpg",
    alt: "Sparse interior with light through a window",
    focal: "50% 45%",
  },
  "why-buyers-decide-who-they-trust-before-they-speak-to-sales": {
    src: "/perspectives/hero-01-better-than-internet.jpg",
    alt: "Brutalist concrete staircase — structure and recognition",
    credit: "Korhan Eser / Unsplash",
    creditUrl: "https://unsplash.com/photos/AKSWyihJhFk",
    focal: "50% 42%",
  },
  "service-business-positioning": {
    src: "/perspectives/hero-03-five-stars-trust.jpg",
    alt: "Symmetrical architectural hallway — distinction and credibility",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/LXxl2meq0ag",
    focal: "50% 45%",
  },
  "marketing-attribution-service-businesses": {
    src: "/perspectives/hero-06-wrong-attention.jpg",
    alt: "Rail tracks receding — paths and measurement",
    credit: "Aniket Narula / Unsplash",
    creditUrl: "https://unsplash.com/photos/1G-IeY7L7G4",
    focal: "50% 55%",
  },
  "why-good-websites-lose-enquiries": {
    src: "/perspectives/hero-07-contact-page-confidence.jpg",
    alt: "Architectural entrance — the last step before enquiry",
    credit: "Pexels",
    creditUrl: "https://www.pexels.com/photo/8134750/",
    focal: "50% 48%",
  },
  "what-makes-a-sales-proposal-win": {
    src: "/perspectives/hero-05-referral-isnt-the-sale.jpg",
    alt: "Curved concrete staircase — decision after the conversation",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/SVZQZbOFQnA",
    focal: "52% 38%",
  },
  "your-marketing-isnt-broken-your-assumptions-might-be": {
    src: "/perspectives/hero-06-wrong-attention.jpg",
    alt: "Rail tracks and geometric lines receding in monochrome",
    credit: "Aniket Narula / Unsplash",
    creditUrl: "https://unsplash.com/photos/1G-IeY7L7G4",
    focal: "50% 55%",
  },
  "map-search-intent-service-pages": {
    src: "/perspectives/hero-08-authority-not-blog.jpg",
    alt: "Brutalist facade of repeated balconies — every page with its own place",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/ShffXM6u-jo",
    focal: "50% 30%",
  },
};

export const PERSPECTIVES_COLLECTION_HERO: PerspectiveHero = {
  src: "/perspectives/hero-00-collection-masthead.jpg",
  alt: "Reflections in modern building windows, black and white",
  credit: "Unsplash",
  creditUrl: "https://unsplash.com/photos/nvXeUvh2zgk",
  focal: "45% 40%",
};

export function getPerspectiveHero(slug: string): PerspectiveHero {
  return PERSPECTIVE_HEROES[resolvePerspectiveSlug(slug)] ?? PERSPECTIVES_COLLECTION_HERO;
}
