import type { PerspectiveArticle } from "@/data/perspectives";
import { SITE } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/canonical-url";
import { articleFullTitle } from "@/lib/perspective-article";
import { getPerspectiveHero } from "@/data/perspective-heroes";

/**
 * Schema.org Article JSON-LD for perspective essays.
 * Helps search engines understand headline, author, dates and canonical URL.
 */
export function perspectiveArticleJsonLd(article: PerspectiveArticle) {
  const url = absoluteUrl(`/perspectives/${article.slug}`);
  const headline = articleFullTitle(article);
  const hero = getPerspectiveHero(article.slug);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: article.dek,
    image: [absoluteUrl(hero.src)],
    datePublished: article.publishedAt ?? undefined,
    dateModified: article.publishedAt ?? undefined,
    author: {
      "@type": "Person",
      name: SITE.founder,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(SITE.logo),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: article.category,
    timeRequired: `PT${article.readMinutes}M`,
    inLanguage: "en-GB",
  };
}
