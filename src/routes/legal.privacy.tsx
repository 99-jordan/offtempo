import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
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

const PATH = "/legal/privacy";

export const Route = createFileRoute("/legal/privacy")({
  head: () =>
    legalHead(
      PATH,
      "Privacy notice",
      "How OffTempo collects and uses personal data, the lawful basis for each use, who we share it with, how long we keep it and your rights under UK data protection law.",
    ),
  component: Privacy,
});

const link = "underline underline-offset-4";

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 align-bottom font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border align-top">
              {r.map((c, j) => (
                <td key={j} className="py-3 pr-4">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Privacy() {
  return (
    <LegalLayout
      path={PATH}
      title="Privacy notice"
      intro={
        <p>
          This notice explains how we collect and use personal data about the people we deal with,
          as required by Articles 13 and 14 of the UK General Data Protection Regulation (UK GDPR).
          We collect as little as we need, we do not sell it, and we do not use advertising or
          analytics trackers on this site.
        </p>
      }
    >
      <Section n="1" title="Who we are">
        <Clause n="1.1">
          <p>
            The controller of your personal data is <WhoWeAre />. We are registered with the
            Information Commissioner’s Office (ICO) under registration number <Fill k="icoNumber" />
            .
          </p>
        </Clause>
        <Clause n="1.2">
          <p>
            For any question about this notice or your data, email <Fill k="privacyEmail" />. We are
            not required to appoint a data protection officer. Our founder is responsible for data
            protection.
          </p>
        </Clause>
      </Section>

      <Section n="2" title="Who this notice covers">
        <List
          items={[
            "people who visit this website;",
            "people who send us an enquiry or request a free Spectrum Scan;",
            "founders, staff and advisers of our clients and of businesses we work with;",
            "people at businesses we contact about our services (business prospects); and",
            "people who work for our suppliers and partners.",
          ]}
        />
        <p>
          When a client asks us to handle personal data on its behalf (for example, its customer
          list for a campaign), we act as that client’s processor. The client’s own privacy notice
          applies to that data, and our{" "}
          <a className={link} href="/legal/terms-of-business">
            terms of business
          </a>{" "}
          set out how we handle it.
        </p>
      </Section>

      <Section n="3" title="The personal data we collect">
        <Table
          head={["Category", "Examples"]}
          rows={[
            [
              "Identity and contact",
              "Name, job title, business name, business email, phone number.",
            ],
            [
              "Enquiry and scan details",
              "Your website, what you sell, the competitors you name, and anything you write in a form or email.",
            ],
            [
              "Client and transaction",
              "Services bought, proposals, invoices, payment status, meeting notes and project correspondence. Card details are taken by our payment provider and never seen or stored by us.",
            ],
            [
              "Prospect research",
              "Name, role, business email and public facts about the business, such as its website, recent news and funding announcements.",
            ],
            [
              "Technical",
              "IP address, browser and device type, and pages requested, as recorded in our host’s security and server logs.",
            ],
            [
              "Marketing preferences",
              "Whether you have asked not to hear from us, so that we can respect it.",
            ],
          ]}
        />
        <p>
          We do not ask for special category data (such as health or ethnicity) or criminal records
          data. Please do not send it to us.
        </p>
      </Section>

      <Section n="4" title="Where we get it">
        <List
          items={[
            "From you, when you fill in a form, book a call, email us or work with us.",
            "From your colleagues, for example when a founder introduces us to a team member.",
            "From public sources such as business websites, Companies House, press coverage and professional profiles, when we research businesses we think may want our services.",
            "From people who refer you to us.",
            "Automatically from our hosting provider when you visit the site.",
          ]}
        />
        <p>
          If we obtain your details from someone other than you, we will give you the information in
          this notice within one month, and at the latest in our first message to you (UK GDPR
          Article 14).
        </p>
      </Section>

      <Section n="5" title="How we use it and our lawful basis">
        <p>UK GDPR Article 6(1) requires a lawful basis for each use. These are ours:</p>
        <Table
          head={["Purpose", "Lawful basis"]}
          rows={[
            [
              "Replying to enquiries and preparing and sending a Spectrum Scan.",
              "Taking steps at your request before entering into a contract (Art. 6(1)(b)), or, where you act for a company, our legitimate interest in responding to business enquiries (Art. 6(1)(f)).",
            ],
            [
              "Delivering our services, managing the client relationship and keeping project records.",
              "Performance of a contract (Art. 6(1)(b)) where you are our client; otherwise our legitimate interest in delivering work for the business you represent (Art. 6(1)(f)).",
            ],
            [
              "Invoicing, accounting and keeping tax records.",
              "Compliance with a legal obligation (Art. 6(1)(c)).",
            ],
            [
              "Contacting businesses we reasonably think may benefit from our services, and following up once on a scan you requested.",
              "Our legitimate interest in direct marketing to businesses (Art. 6(1)(f)), always subject to your right to object. See section 6.",
            ],
            [
              "Keeping the website secure and working, and preventing abuse.",
              "Our legitimate interest in running a secure website (Art. 6(1)(f)).",
            ],
            [
              "Publishing a testimonial or case study that names you.",
              "Your consent (Art. 6(1)(a)), which you can withdraw for future use at any time.",
            ],
            [
              "Establishing, exercising or defending legal claims.",
              "Our legitimate interest in protecting our business (Art. 6(1)(f)).",
            ],
          ]}
        />
        <p>
          Where we rely on legitimate interests, we have balanced our interests against yours and
          concluded that the use is expected and has a minimal privacy impact. You can ask us for
          details of that assessment.
        </p>
      </Section>

      <Section n="6" title="Business contacts and marketing emails">
        <Clause n="6.1">
          <p>
            We send marketing emails to business addresses only. Under regulation 22 of the Privacy
            and Electronic Communications (EC Directive) Regulations 2003 (PECR), we will not send
            unsolicited marketing emails to individual subscribers, which includes sole traders and
            some partnerships, unless they have agreed to receive them or they are an existing
            customer who has not opted out.
          </p>
        </Clause>
        <Clause n="6.2">
          <p>
            Every marketing email identifies us and gives a valid address to reply to (PECR
            regulation 23) and offers a simple way to opt out.
          </p>
        </Clause>
        <Clause n="6.3">
          <p>
            You have an absolute right to object to direct marketing (UK GDPR Article 21(2) and
            (3)). If you tell us to stop, we will stop and add your email address to a suppression
            list so that we do not contact you again.
          </p>
        </Clause>
      </Section>

      <Section n="7" title="Who we share it with">
        <p>
          We do not sell personal data. We share it only with service providers who process it for
          us under contracts that meet UK GDPR Article 28, and only as far as they need it:
        </p>
        <Table
          head={["Provider", "What they do"]}
          rows={[
            ["Cloudflare, Inc.", "Hosts the website and protects it from attacks."],
            [
              "Supabase, Inc.",
              <>
                Stores enquiries and scan requests in a database hosted in{" "}
                <Fill k="dataHostRegion" />.
              </>,
            ],
            ["Google (Google Workspace)", "Business email, calendar and documents."],
            ["Stripe Payments UK, Ltd", "Takes card payments for paid services."],
            [
              "Scheduling and email-sending tools",
              "Book calls and send business emails on our behalf.",
            ],
            [
              "AI service providers",
              "Help us analyse public website content and draft documents, under terms that do not allow them to train on what we send.",
            ],
            ["Accountants and professional advisers", "Bookkeeping, tax and legal advice."],
          ]}
        />
        <p>
          We may also disclose data where the law requires it, to protect our legal rights, or to a
          buyer if our business is sold, in which case the buyer must keep using it in line with
          this notice.
        </p>
        <p>
          <strong>Voice dictation.</strong> Some form fields have a Speak button. It uses your
          browser’s built-in speech recognition, not a service we run. If you choose to use it, your
          browser asks for microphone permission and sends the audio to its own provider (for
          example Google in Chrome or Apple in Safari) to turn it into text, under that provider’s
          privacy terms. We never receive or store the recording, only the text that appears in the
          field and that you choose to submit. If you prefer, type instead.
        </p>
      </Section>

      <Section n="8" title="International transfers">
        <p>
          Some providers process data outside the UK. When they do, we make sure the transfer is
          protected by one of the safeguards in Chapter V of the UK GDPR: a UK adequacy regulation
          (which covers the European Economic Area), the UK Extension to the EU-US Data Privacy
          Framework for certified US companies, or the ICO’s International Data Transfer Agreement
          or UK Addendum to the EU Standard Contractual Clauses. Ask us if you would like more
          detail.
        </p>
      </Section>

      <Section n="9" title="How long we keep it">
        <Table
          head={["Data", "How long"]}
          rows={[
            [
              "Enquiries and scan requests that do not lead to work",
              "24 months from our last contact, then deleted.",
            ],
            [
              "Client records, contracts and project correspondence",
              "Six years after the engagement ends, the period in which contract claims can be brought under the Limitation Act 1980.",
            ],
            [
              "Invoices and accounting records",
              "As long as tax and company law require, generally six years.",
            ],
            [
              "Prospect research",
              "12 months from our last contact if you do not reply, then deleted.",
            ],
            [
              "Marketing suppression list",
              "Kept for as long as we market, holding only what we need to avoid contacting you.",
            ],
            ["Server and security logs", "Kept by Cloudflare for its short standard periods."],
          ]}
        />
      </Section>

      <Section n="10" title="Your rights">
        <p>Under the UK GDPR you have the right to:</p>
        <List
          items={[
            "be informed about how we use your data (this notice);",
            "access a copy of your data (Article 15);",
            "have inaccurate data corrected (Article 16);",
            "have your data erased in certain circumstances (Article 17);",
            "restrict our use of your data in certain circumstances (Article 18);",
            "receive data you gave us in a portable format, where we rely on consent or contract (Article 20);",
            "object to our use based on legitimate interests, and to direct marketing at any time (Article 21); and",
            "withdraw consent at any time, without affecting what we did before.",
          ]}
        />
        <p>
          To use any of these rights, email <Fill k="privacyEmail" />. It is free. We will reply
          within one month, or tell you within that month if a complex request needs up to two more
          months (UK GDPR Article 12(3)). We may need to confirm your identity first.
        </p>
      </Section>

      <Section n="11" title="Complaints">
        <p>
          If you are unhappy with how we have used your data, please complain to us first at{" "}
          <Fill k="privacyEmail" />. We will acknowledge your complaint within 30 days, look into it
          without undue delay and tell you the outcome, as the Data Protection Act 2018 (as amended
          by the Data (Use and Access) Act 2025) requires.
        </p>
        <p>
          You can also complain to the Information Commissioner’s Office, Wycliffe House, Water
          Lane, Wilmslow, Cheshire SK9 5AF, telephone 0303 123 1113, or online at{" "}
          <a
            className={link}
            href="https://ico.org.uk/make-a-complaint/"
            rel="noreferrer noopener"
            target="_blank"
          >
            ico.org.uk/make-a-complaint
          </a>
          .
        </p>
      </Section>

      <Section n="12" title="Security">
        <p>
          We use technical and organisational measures appropriate to the risk (UK GDPR Article 32),
          including encrypted connections, access controls on our database and accounts, two-factor
          authentication and limiting who can see personal data. If a breach is likely to put your
          rights at risk, we will report it to the ICO within 72 hours of becoming aware of it and
          tell you without undue delay where the law requires (Articles 33 and 34).
        </p>
      </Section>

      <Section n="13" title="Automated decisions and AI">
        <p>
          We do not make decisions about you based solely on automated processing that have legal or
          similarly significant effects. We may use AI tools to help analyse public information
          about a business or draft a report, but a person at {LEGAL.tradingName} reviews and is
          responsible for everything we send.
        </p>
      </Section>

      <Section n="14" title="Children">
        <p>
          Our website and services are for businesses. We do not knowingly collect data from anyone
          under 18.
        </p>
      </Section>

      <Section n="15" title="Changes to this notice">
        <p>
          We will update this notice when our practices change. The date at the top shows the latest
          version. If a change is significant, we will tell clients and people on our mailing lists
          directly.
        </p>
      </Section>
    </LegalLayout>
  );
}
