import { createFileRoute, notFound } from "@tanstack/react-router";
import { PerspectiveCtaPage } from "@/components/site/PerspectiveCtaPage";
import { getPerspective } from "@/data/perspectives";
import { getPerspectiveCta } from "@/data/perspective-ctas";
export const Route = createFileRoute("/perspectives/$slug/next")({
  head: ({ params }) => {
    const article = getPerspective(params.slug);
    const cta = getPerspectiveCta(params.slug);
    if (!article || !cta || article.status !== "published") {
      return { meta: [{ title: "OffTempo — OffTempo Review" }] };
    }
    const title = `${cta.page.headline} — OffTempo`;
    return {
      meta: [
        { title },
        { name: "description", content: cta.page.body },
        { name: "robots", content: "noindex, follow" },
      ],
      links: [{ rel: "canonical", href: `/perspectives/${article.slug}` }],
    };
  },
  loader: ({ params }) => {
    const article = getPerspective(params.slug);
    const cta = getPerspectiveCta(params.slug);
    if (!article || !cta || article.status !== "published") {
      throw notFound();
    }
    return { article, cta };
  },
  component: PerspectiveNextPage,
});

function PerspectiveNextPage() {
  const { article, cta } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-2 sm:px-8 sm:pb-32 sm:pt-4">
      <PerspectiveCtaPage article={article} cta={cta} />
    </div>
  );
}
