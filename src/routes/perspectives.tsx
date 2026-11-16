import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { Header } from "@/components/site/Header";
import { InnerPageBrand } from "@/components/site/InnerPageBrand";
import { Footer } from "@/components/site/Footer";
import { publishScrollBrandProgress } from "@/lib/scroll-progress";

/** Shared chrome so index → article navigation does not remount header / brand. */
export const Route = createFileRoute("/perspectives")({
  component: PerspectivesLayout,
});

function PerspectivesLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    window.scrollTo(0, 0);
    publishScrollBrandProgress(0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[var(--ot-cream)] text-[var(--ot-ink)]">
      <Header />
      <main>
        <InnerPageBrand />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}