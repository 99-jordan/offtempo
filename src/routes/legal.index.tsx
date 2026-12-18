import { createFileRoute } from "@tanstack/react-router";
import { Fill, LegalLayout, Section, WhoWeAre, legalHead } from "@/components/legal/LegalLayout";
import { LEGAL } from "@/lib/legal-config";

const PATH = "/legal";

export const Route = createFileRoute("/legal/")({
  head: () =>
    legalHead(
      PATH,
      "Legal",
      "Who OffTempo is, how to contact us, and the terms, privacy notice and policies that apply to our website and services.",
    ),
  component: LegalIndex,
});

const DOCS = [
  [
    "/legal/website-terms",
    "Website terms of use",
    "The rules for using this website and its free content, including the Spectrum Scan.",
  ],
  [
    "/legal/privacy",
    "Privacy notice",
    "What personal data we collect, why, the lawful basis, who we share it with, how long we keep it and your rights.",
  ],
  [
    "/legal/cookies",
    "Cookie policy",
    "The cookies and similar technologies this site uses. Today that is only what is strictly necessary.",
  ],
  [
    "/legal/terms-of-business",
    "Terms of business",
    "The contract terms for the OffTempo Review, Sprints, Transformations and Partner retainers.",
  ],
  [
    "/legal/revenue-share",
    "Revenue share and commission terms",
    "The extra terms that apply when we are paid wholly or partly by a share of revenue or commission.",
  ],
] as const;

function LegalIndex() {
  return (
    <LegalLayout
      path={PATH}
      title="Legal"
      intro={
        <p>
          This page says who we are, how to reach us and which documents apply to you. We work only
          with businesses. Our services are not offered to consumers.
        </p>
      }
    >
      <Section title="Who we are">
        <p>
          This website and the {LEGAL.tradingName} services are provided by <WhoWeAre />.
        </p>
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[12rem_1fr]">
          <dt className="text-muted-foreground">Email</dt>
          <dd>
            <Fill k="email" />
          </dd>
          <dt className="text-muted-foreground">Address</dt>
          <dd>
            <Fill k="address" />
          </dd>
          {LEGAL.entityType !== "sole-trader" ? (
            <>
              <dt className="text-muted-foreground">Company number</dt>
              <dd>
                <Fill k="companyNumber" /> (registered in {LEGAL.registeredIn})
              </dd>
            </>
          ) : null}
          <dt className="text-muted-foreground">ICO registration</dt>
          <dd>
            <Fill k="icoNumber" />
          </dd>
          {LEGAL.vatNumber ? (
            <>
              <dt className="text-muted-foreground">VAT number</dt>
              <dd>{LEGAL.vatNumber}</dd>
            </>
          ) : null}
        </dl>
        <p className="text-sm text-muted-foreground">
          These details are given under the Electronic Commerce (EC Directive) Regulations 2002
          (regulation 6) and, for a company, the Company, Limited Liability Partnership and Business
          (Names and Trading Disclosures) Regulations 2015 made under the Companies Act 2006.
        </p>
      </Section>

      <Section title="Our documents">
        <ul className="divide-y divide-border border-y border-border">
          {DOCS.map(([href, label, text]) => (
            <li key={href} className="py-4">
              <a href={href} className="font-semibold underline-offset-4 hover:underline">
                {label}
              </a>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Which terms apply to you">
        <p>
          If you only browse the website or request a free Spectrum Scan, the website terms of use,
          privacy notice and cookie policy apply. If you buy a service from us, the terms of
          business apply, together with your order or proposal. If part of our fee is a share of
          revenue or commission, the revenue share terms apply as well.
        </p>
      </Section>

      <Section title="Complaints">
        <p>
          If something has gone wrong, email us at <Fill k="email" /> and we will acknowledge your
          complaint within five working days and aim to resolve it within 30 days. For privacy
          complaints, see section 11 of the{" "}
          <a className="underline underline-offset-4" href="/legal/privacy">
            privacy notice
          </a>
          .
        </p>
      </Section>
    </LegalLayout>
  );
}
