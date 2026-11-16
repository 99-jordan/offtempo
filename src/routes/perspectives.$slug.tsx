import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { resolvePerspectiveSlug } from "@/data/perspective-slugs";

/** Layout for /perspectives/:slug and /perspectives/:slug/next */
export const Route = createFileRoute("/perspectives/$slug")({
  beforeLoad: ({ params }) => {
    const canonical = resolvePerspectiveSlug(params.slug);
    if (canonical !== params.slug) {
      throw redirect({
        to: "/perspectives/$slug",
        params: { slug: canonical },
        replace: true,
      });
    }
  },
  component: PerspectiveSlugLayout,
});

function PerspectiveSlugLayout() {
  return <Outlet />;
}
