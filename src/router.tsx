import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { pageTransition } from "@/lib/page-transition";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultViewTransition: pageTransition,
    defaultPreload: "intent", // ready before the click, so the change starts at once
    defaultPreloadStaleTime: 0,
  });

  return router;
};
