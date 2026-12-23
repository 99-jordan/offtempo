import { createFileRoute } from "@tanstack/react-router";
import { Clause, Fill, LegalLayout, Section, legalHead } from "@/components/legal/LegalLayout";

const PATH = "/legal/cookies";

export const Route = createFileRoute("/legal/cookies")({
  head: () =>
    legalHead(
      PATH,
      "Cookie policy",
      "The cookies and similar technologies the OffTempo website uses, why, and how to control them.",
    ),
  component: Cookies,
});

const link = "underline underline-offset-4";

function Cookies() {
  return (
    <LegalLayout
      path={PATH}
      title="Cookie policy"
      intro={
        <p>
          This site does not use advertising, tracking or analytics cookies. It only uses what is
          strictly necessary to deliver and protect the site, which is why you do not see a cookie
          banner.
        </p>
      }
    >
      <Section n="1" title="What the law says">
        <Clause n="1.1">
          <p>
            Regulation 6 of the Privacy and Electronic Communications (EC Directive) Regulations
            2003 (PECR) says that a website may only store or read information on your device
            (through cookies, local storage or similar technologies) if you have been given clear
            information and have consented. There is an exemption for storage that is strictly
            necessary to provide a service you have asked for, or only to carry a communication.
          </p>
        </Clause>
      </Section>

      <Section n="2" title="What this site uses">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Set by</th>
                <th className="py-2 pr-4 font-semibold">Purpose</th>
                <th className="py-2 pr-4 font-semibold">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border align-top">
                <td className="py-3 pr-4">__cf_bm, cf_clearance</td>
                <td className="py-3 pr-4">Cloudflare (our host)</td>
                <td className="py-3 pr-4">
                  Tell people from bots and block attacks. Only set when Cloudflare’s protection is
                  triggered. Strictly necessary.
                </td>
                <td className="py-3 pr-4">
                  Up to 30 minutes (__cf_bm); up to the security period set (cf_clearance)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Fonts are served from our own site, so no font provider sets cookies. Our enquiry and
          booking forms send your details to our email inbox when you press submit, but they do not
          store anything on your device.
        </p>
      </Section>

      <Section n="3" title="Third-party pages">
        <p>
          When you click through to book a call or pay, you leave this site for the provider’s own
          page (for example, Stripe). That provider may set its own cookies, which its own cookie
          policy explains.
        </p>
      </Section>

      <Section n="4" title="If this changes">
        <p>
          If we add analytics or any other non-essential technology, we will update this policy
          first and, where PECR requires consent, ask for it before anything is set, with an equally
          easy way to refuse.
        </p>
      </Section>

      <Section n="5" title="Controlling cookies">
        <p>
          You can block or delete cookies in your browser settings. Blocking Cloudflare’s security
          cookies may mean you are asked to complete a check before the site loads.
        </p>
      </Section>

      <Section n="6" title="Questions">
        <p>
          Email <Fill k="privacyEmail" />. Our{" "}
          <a className={link} href="/legal/privacy">
            privacy notice
          </a>{" "}
          explains how we use personal data more generally.
        </p>
      </Section>
    </LegalLayout>
  );
}
