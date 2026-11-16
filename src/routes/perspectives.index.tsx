import { createFileRoute } from "@tanstack/react-router";
import { PerspectivesIndex } from "@/components/site/PerspectivesIndex";
import { publishedPerspectives } from "@/data/perspectives";

const TITLE = "Perspectives — OffTempo";
const DESCRIPTION =
  "Research-led insights across digital growth, sales systems, brand positioning and marketing — clustered for how founder-led businesses are found, understood and chosen.";

export const Route = createFileRoute("/perspectives/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/perspectives" },
    ],
    links: [{ rel: "canonical", href: "/perspectives" }],
  }),
  component: PerspectivesPage,
});

function PerspectivesPage() {
  const articles = publishedPerspectives();

  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-2 sm:px-8 sm:pt-4">
      <PerspectivesIndex articles={articles} />
    </div>
  );
}
