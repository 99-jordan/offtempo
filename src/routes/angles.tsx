import { useEffect, useRef } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { InnerPageBrand } from "@/components/site/InnerPageBrand";
import { Footer } from "@/components/site/Footer";
import { AnglesStudio } from "@/components/site/AnglesStudio";
import { CONNECT_COPY, WAYS_TO_WORK } from "@/data/angles";
import { SITE } from "@/lib/site-config";
import { isPillarHash, scrollToCapabilities } from "@/lib/scroll-to-capabilities";

const TITLE = `What we build — ${SITE.name}`;
const DESCRIPTION =
  "Different problems need different tools. OffTempo works across positioning, marketing, sales and digital discovery — scoped by diagnosis, not a service menu.";

export const Route = createFileRoute("/angles")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/angles" },
    ],
    links: [{ rel: "canonical", href: "/angles" }],
  }),
  component: AnglesPage,
});

function usePillarHashScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const entryHash = useRef(
    typeof window !== "undefined" ? window.location.hash : "",
  );
  const didAlign = useRef(false);

  useEffect(() => {
    if (pathname !== "/angles") {
      didAlign.current = false;
      return;
    }
    if (didAlign.current) return;
    if (!isPillarHash(entryHash.current)) return;
    didAlign.current = true;

    const align = () => scrollToCapabilities();
    const raf = requestAnimationFrame(() => requestAnimationFrame(align));
    const late = window.setTimeout(align, 100);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
    };
  }, [pathname]);
}

function AnglesPage() {
  usePillarHashScroll();

  return (
    <div className="min-h-screen bg-[var(--ot-cream)] text-[var(--ot-ink)]">
      <Header />
      <main>
        <InnerPageBrand />
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-2 sm:px-8 sm:pb-12 sm:pt-4">
          <p className="ot-type-eyebrow tracking-[0.18em] text-[var(--ot-blue-deep)]">
            What we build
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.15rem]">
            Different problems need
            <span className="mt-3 block font-semibold">different tools.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-black/55 sm:text-lg">
            {SITE.name} works across the parts of a business that affect how it is understood,
            discovered, bought from and grown.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-black/50">
            We don&apos;t start by selling you a website, campaign or CRM. We work out what&apos;s
            getting in the way — then build the right system around it.
          </p>

          <div className="mt-14 scroll-mt-[7.5rem] sm:mt-16" id="capabilities">
            <AnglesStudio />
          </div>
        </section>

        <section className="border-t border-black/10 bg-[var(--ot-cream)]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="ot-type-eyebrow text-[var(--ot-blue-deep)]">
              How the pieces connect
            </p>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[var(--ot-ink)]">
              {CONNECT_COPY.lead}
            </p>
            <ul className="mt-8 max-w-2xl space-y-2 text-base leading-relaxed text-black/55">
              {CONNECT_COPY.points.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-black/50">{CONNECT_COPY.close}</p>
            <p className="mt-6 text-xl font-semibold tracking-tight text-[var(--ot-ink)]">
              Find the friction.
              <br />
              Build the fix.
            </p>
          </div>
        </section>

        <section className="border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="ot-type-eyebrow text-[var(--ot-blue-deep)]">
              Ways to work
            </p>

            <div className="mt-12 grid gap-10 sm:mt-14 sm:grid-cols-2 sm:gap-12">
              {WAYS_TO_WORK.map((item) => (
                <div
                  key={item.name}
                  className="py-2 sm:py-0 sm:pr-8"
                >
                  <h3 className="text-xl font-semibold tracking-tight">{item.name}</h3>
                  <p className="mt-2 text-base font-semibold text-black/70">{item.title}</p>
                  <p className="mt-3 text-base leading-relaxed text-black/50">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 flex flex-col gap-4 sm:mt-24 sm:flex-row sm:items-center">
              <a
                href="/#review"
                className="ot-pill-cta ot-pill-cta--ink gap-2 px-7 py-3.5 text-base font-semibold"
              >
                Start with an {SITE.reviewOffer}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/approach"
                className="text-base font-medium text-black/55 underline-offset-4 hover:text-[var(--ot-blue-deep)] hover:underline"
              >
                Read the full approach
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}