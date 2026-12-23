import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LEGAL, LEGAL_DOCS, LEGAL_PLACEHOLDERS, type LegalKey } from "@/lib/legal-config";

/** Shows a legal detail, or a highlighted placeholder while it is still empty. */
export function Fill({ k }: { k: LegalKey }) {
  let value = String(LEGAL[k] ?? "");
  if (k === "privacyEmail" && !value) value = LEGAL.email;
  if (value) {
    if (k === "email" || k === "privacyEmail") {
      return (
        <a className="underline underline-offset-4" href={`mailto:${value}`}>
          {value}
        </a>
      );
    }
    return <>{value}</>;
  }
  return (
    <mark className="rounded-[2px] bg-[#FFE9A8] px-1 text-[0.95em] text-[#5A3B00]">
      [{LEGAL_PLACEHOLDERS[k] ?? k}]
    </mark>
  );
}

/** "OffTempo Ltd (company number 123), registered in England and Wales" etc. */
export function WhoWeAre() {
  if (LEGAL.entityType === "sole-trader") {
    return (
      <>
        <Fill k="entityName" />, a sole trader trading as {LEGAL.tradingName}, of{" "}
        <Fill k="address" />
      </>
    );
  }
  return (
    <>
      <Fill k="entityName" />, trading as {LEGAL.tradingName}, a company registered in{" "}
      {LEGAL.registeredIn} with company number <Fill k="companyNumber" />, whose registered office
      is at <Fill k="address" />
    </>
  );
}

export function Section({
  n,
  title,
  children,
}: {
  n?: string;
  title: string;
  children: ReactNode;
}) {
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return (
    <section id={id} className="scroll-mt-28 border-t border-border pt-8">
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
        {n ? <span className="mr-3 tabular-nums text-muted-foreground">{n}</span> : null}
        {title}
      </h2>
      <div className="legal-prose mt-4 space-y-4 text-[0.97rem] leading-relaxed text-foreground/85">
        {children}
      </div>
    </section>
  );
}

export function Clause({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] sm:grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2">
      <span className="tabular-nums text-muted-foreground">{n}</span>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalLayout({
  path,
  eyebrow = "Legal",
  title,
  intro,
  children,
}: {
  path: string;
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <nav aria-label="Legal documents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Legal</p>
            <ul className="mt-4 space-y-2 text-sm">
              {LEGAL_DOCS.map((d) => (
                <li key={d.href}>
                  <a
                    href={d.href}
                    aria-current={d.href === path ? "page" : undefined}
                    className={
                      d.href === path
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }
                  >
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="min-w-0 max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">Last updated {LEGAL.lastUpdated}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/80">{intro}</div>
            <div className="mt-12 space-y-10">{children}</div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function legalHead(path: string, title: string, description: string) {
  const full = `${title} | OffTempo`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
