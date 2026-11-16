import { createFileRoute, notFound } from "@tanstack/react-router";
import { PerspectiveArticleView } from "@/components/site/PerspectiveArticleView";
import { getPerspective } from "@/data/perspectives";
import { getPerspectiveMarkdown } from "@/lib/perspective-markdown";
import { articleFullTitle } from "@/lib/perspective-article";
import { perspectiveArticleJsonLd } from "@/lib/article-json-ld";
import { absoluteUrl } from "@/lib/canonical-url";
import { getPerspectiveHero } from "@/data/perspective-heroes";

export const Route = createFileRoute("/perspectives/$slug/")({
  head: ({ params }) => {
    const article = getPerspective(params.slug);
    if (!article || article.status !== "published") {
      return { meta: [{ title: "Perspectives — OffTempo" }] };
    }
    const title = `${articleFullTitle(article)} — OffTempo Perspectives`;
    const canonical = `/perspectives/${article.slug}`;
    const hero = getPerspectiveHero(article.slug);
    const ogImage = absoluteUrl(hero.src);
    return {
      meta: [
        { title },
        { name: "description", content: article.dek },
        { property: "og:title", content: title },
        { property: "og:description", content: article.dek },
        { property: "og:type", content: "article" },
        { property: "og:url", content: absoluteUrl(canonical) },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(perspectiveArticleJsonLd(article)),
        },
      ],
    };
  },
  loader: ({ params }) => {
    const article = getPerspective(params.slug);
    const markdown = getPerspectiveMarkdown(params.slug);
    if (!article || article.status !== "published" || !markdown) {
      throw notFound();
    }
    return { article, markdown };
  },
  component: PerspectiveArticlePage,
});

function PerspectiveArticlePage() {
  const { article, markdown } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-2 sm:px-8 sm:pb-32 sm:pt-4">
      <PerspectiveArticleView article={article} markdown={markdown} />
    </div>
  );
}
