import { createFileRoute } from "@tanstack/react-router";
import {
  Clause,
  Fill,
  LegalLayout,
  List,
  Section,
  WhoWeAre,
  legalHead,
} from "@/components/legal/LegalLayout";
import { LEGAL } from "@/lib/legal-config";

const PATH = "/legal/website-terms";

export const Route = createFileRoute("/legal/website-terms")({
  head: () =>
    legalHead(
      PATH,
      "Website terms of use",
      "The terms that apply when you use the OffTempo website, its articles, tools and the free Spectrum Scan.",
    ),
  component: WebsiteTerms,
});

const link = "underline underline-offset-4";

function WebsiteTerms() {
  return (
    <LegalLayout
      path={PATH}
      title="Website terms of use"
      intro={
        <p>
          These terms apply when you use this website, read our articles or request a free Spectrum
          Scan. By using the site you accept them. If you do not accept them, please do not use the
          site.
        </p>
      }
    >
      <Section n="1" title="About us">
        <Clause n="1.1">
          <p>
            This website is operated by <WhoWeAre /> (<strong>“{LEGAL.tradingName}”</strong>,{" "}
            <strong>“we”</strong>, <strong>“us”</strong>). You can contact us at <Fill k="email" />.
          </p>
        </Clause>
        <Clause n="1.2">
          <p>
            These terms cover use of the website only. If you buy a service from us, our{" "}
            <a className={link} href="/legal/terms-of-business">
              terms of business
            </a>{" "}
            apply to that service.
          </p>
        </Clause>
      </Section>

      <Section n="2" title="Other documents that apply">
        <Clause n="2.1">
          <p>
            Our{" "}
            <a className={link} href="/legal/privacy">
              privacy notice
            </a>{" "}
            explains how we use personal data, and our{" "}
            <a className={link} href="/legal/cookies">
              cookie policy
            </a>{" "}
            explains the technologies the site uses on your device.
          </p>
        </Clause>
      </Section>

      <Section n="3" title="Changes to these terms and the site">
        <Clause n="3.1">
          <p>
            We may update these terms. The version on this page when you use the site applies, and
            the date at the top shows when it last changed.
          </p>
        </Clause>
        <Clause n="3.2">
          <p>
            We may change, suspend or withdraw any part of the site, including the Spectrum Scan, at
            any time. The site is free and we do not promise it will always be available or free of
            interruption.
          </p>
        </Clause>
      </Section>

      <Section n="4" title="Information on the site">
        <Clause n="4.1">
          <p>
            Articles, examples, case studies, the sample Review and other content on the site are
            general information. They are written for businesses in general and do not take account
            of your circumstances. They are not legal, financial, tax or investment advice, and you
            should not act on them without advice specific to your business.
          </p>
        </Clause>
        <Clause n="4.2">
          <p>
            Results described in case studies are what happened in that client’s business. They
            depend on that business, its market and how the work was carried out, and they are not a
            forecast of results for any other business.
          </p>
        </Clause>
        <Clause n="4.3">
          <p>
            We take reasonable care to keep content accurate and current, but some of it is dated
            and may no longer reflect the law, platform rules or market conditions.
          </p>
        </Clause>
      </Section>

      <Section n="5" title="The free Spectrum Scan">
        <Clause n="5.1">
          <p>
            The Spectrum Scan is a free, short review based on the information you give us and on
            publicly available information about your business and the competitors you name. It is
            given without charge and without any contract for services.
          </p>
        </Clause>
        <Clause n="5.2">
          <p>
            You confirm that you are entitled to ask for a scan of the business you name, and that
            the information you give us is accurate and does not include anything confidential that
            you are not free to share.
          </p>
        </Clause>
        <Clause n="5.3">
          <p>
            The scan reflects our professional opinion at the date it is given, from limited
            information. Any decision you take on it is yours. If you would like us to rely on
            fuller information and accept contractual responsibility for advice, that is what the
            paid OffTempo Review is for.
          </p>
        </Clause>
        <Clause n="5.4">
          <p>
            We may decline or stop offering scans at our discretion, for example where a request is
            outside the businesses we work with or appears to be made in bad faith.
          </p>
        </Clause>
      </Section>

      <Section n="6" title="Intellectual property">
        <Clause n="6.1">
          <p>
            We own, or are licensed to use, the copyright and other intellectual property in the
            site and its content, including text, design, graphics, the OffTempo name and logo, the
            Momentum Index and the Spectrum Scan method. These works are protected under the
            Copyright, Designs and Patents Act 1988 and other laws.
          </p>
        </Clause>
        <Clause n="6.2">
          <p>
            You may view, print and share extracts of our articles for your own business use, as
            long as you credit {LEGAL.tradingName} and link to the original page. You must not copy
            or reuse substantial parts of the site, use our name or logo to suggest we endorse you,
            or use the content to train or build a competing product or dataset without our written
            permission.
          </p>
        </Clause>
        <Clause n="6.3">
          <p>
            Logos and names of clients and other businesses shown on the site belong to their owners
            and appear with permission or to identify work we have done.
          </p>
        </Clause>
      </Section>

      <Section n="7" title="Acceptable use">
        <Clause n="7.1">
          <p>You must not:</p>
          <List
            items={[
              "use the site in any way that breaks the law or is fraudulent;",
              "submit false information, or information about another person without the right to do so;",
              "try to gain unauthorised access to the site, its servers or databases, or interfere with how they work (which may be an offence under the Computer Misuse Act 1990);",
              "introduce viruses or other harmful material; or",
              "scrape, harvest or bulk-download content or data by automated means, except search engine indexing that respects our robots.txt file.",
            ]}
          />
        </Clause>
      </Section>

      <Section n="8" title="Links to other sites">
        <Clause n="8.1">
          <p>
            Links to other websites, including booking and payment pages run by third parties, are
            provided for convenience. We do not control those sites and are not responsible for
            their content or how they use your data. Their own terms and privacy notices apply.
          </p>
        </Clause>
      </Section>

      <Section n="9" title="Our responsibility to you">
        <Clause n="9.1">
          <p>
            Nothing in these terms excludes or limits our liability for death or personal injury
            caused by our negligence, for fraud or fraudulent misrepresentation, or for any other
            liability that cannot be excluded or limited under the law of England and Wales.
          </p>
        </Clause>
        <Clause n="9.2">
          <p>
            The site, its content and the Spectrum Scan are provided free of charge for general
            information. To the extent the law allows, we exclude all conditions, warranties and
            other terms that might otherwise be implied into these terms by statute, common law or
            the law of equity.
          </p>
        </Clause>
        <Clause n="9.3">
          <p>
            If you use the site as a business, we will not be liable to you, whether in contract,
            tort (including negligence), breach of statutory duty or otherwise, for: (a) loss of
            profits, sales, revenue or business; (b) loss of anticipated savings; (c) loss of
            business opportunity, goodwill or reputation; (d) loss or corruption of data; or (e) any
            indirect or consequential loss, in each case arising out of or in connection with use
            of, or inability to use, the site or reliance on its content or a Spectrum Scan.
          </p>
        </Clause>
        <Clause n="9.4">
          <p>
            Subject to clause 9.1, our total liability to a business user arising out of or in
            connection with the site and any Spectrum Scan, whatever the cause, is limited to £100.
            We consider this reasonable because the site and the scan are free and given on limited
            information, and because paid work, where we accept full responsibility, is available
            under our terms of business. These limits are subject to the reasonableness requirement
            of the Unfair Contract Terms Act 1977.
          </p>
        </Clause>
        <Clause n="9.5">
          <p>
            If you are using the site as a consumer, you have legal rights under the Consumer Rights
            Act 2015 that these terms do not affect. We are responsible for loss you suffer that is
            a foreseeable result of our breaking these terms or failing to use reasonable care and
            skill. We are not responsible for loss that was not foreseeable, and we do not supply
            the site for any commercial or business purpose to consumers.
          </p>
        </Clause>
        <Clause n="9.6">
          <p>
            We are not responsible for viruses or other technologically harmful material that may
            reach your device through the site, provided we have taken reasonable steps to prevent
            it. You should use your own virus protection.
          </p>
        </Clause>
      </Section>

      <Section n="10" title="General">
        <Clause n="10.1">
          <p>If any part of these terms is found to be unenforceable, the rest remains in force.</p>
        </Clause>
        <Clause n="10.2">
          <p>
            No one other than you and us has any right to enforce these terms under the Contracts
            (Rights of Third Parties) Act 1999.
          </p>
        </Clause>
        <Clause n="10.3">
          <p>
            These terms, and any dispute or claim (including non-contractual disputes or claims)
            arising out of or in connection with them or the site, are governed by the law of{" "}
            {LEGAL.governingLaw}. The courts of England and Wales have exclusive jurisdiction,
            except that a consumer living in Scotland or Northern Ireland may also bring proceedings
            in their home courts.
          </p>
        </Clause>
      </Section>
    </LegalLayout>
  );
}
