import { createFileRoute } from "@tanstack/react-router";
import { Clause, LegalLayout, List, Section, legalHead } from "@/components/legal/LegalLayout";
import { LEGAL } from "@/lib/legal-config";

const PATH = "/legal/revenue-share";

export const Route = createFileRoute("/legal/revenue-share")({
  head: () =>
    legalHead(
      PATH,
      "Revenue share and commission terms",
      "The terms that apply when OffTempo is paid wholly or partly by a share of revenue or commission.",
    ),
  component: RevenueShare,
});

const link = "underline underline-offset-4";

function RevenueShare() {
  return (
    <LegalLayout
      path={PATH}
      title="Revenue share and commission terms"
      intro={
        <>
          <p>
            These terms apply when part or all of our fee is a share of revenue or a commission.
            They sit alongside our{" "}
            <a className={link} href="/legal/terms-of-business">
              terms of business
            </a>
            , which still apply. Words defined there have the same meaning here.
          </p>
          <p className="text-base text-muted-foreground">
            Each deal has its own Deal Sheet (part of the Order) that sets the rate, what counts,
            the term and the tail period. Where the Deal Sheet and these terms differ, the Deal
            Sheet wins.
          </p>
        </>
      }
    >
      <Section n="1" title="Definitions">
        <List
          items={[
            <>
              <strong>“Attributable Sale”</strong> means a sale of the products or services named in
              the Deal Sheet that is made (a) through a tracking link, discount code, landing page,
              funnel, sales call or campaign that we set up, run or carry out; (b) to a customer,
              partner or distributor we introduced; or (c) on any other basis the Deal Sheet sets
              out.
            </>,
            <>
              <strong>“Net Revenue”</strong> means the amounts actually received by you or your
              group companies from Attributable Sales, less only: VAT and other sales taxes; refunds
              and chargebacks actually given within the refund window in clause 4.3; and payment
              processing fees. No other costs (such as advertising spend, platform fees, fulfilment
              or staff costs) are deducted unless the Deal Sheet says so.
            </>,
            <>
              <strong>“Commission”</strong> means the percentage of Net Revenue, or other amount,
              set out in the Deal Sheet.
            </>,
            <>
              <strong>“Tail Period”</strong> means the period after the Contract ends during which
              Commission remains payable, as set out in the Deal Sheet, or six months if none is
              stated.
            </>,
          ]}
        />
      </Section>

      <Section n="2" title="What each of us does">
        <Clause n="2.1">
          <p>
            We will carry out the growth, marketing, partnership or sales activities set out in the
            Deal Sheet, to the standard in clause 4.1 of the terms of business. Clause 5 of the
            terms of business (results, forecasts and opinions) applies in full. Commission is how
            we are paid; it is not a promise that any level of sales will be reached.
          </p>
        </Clause>
        <Clause n="2.2">
          <p>
            You are the seller of record for every Attributable Sale. You decide your prices and
            terms of sale, enter into every contract with your customers, and are responsible for
            your products and services, fulfilment, customer service, refunds and tax. You are
            responsible for making sure your offers, sales and advertising comply with the law,
            including the Consumer Rights Act 2015, the Consumer Contracts (Information,
            Cancellation and Additional Charges) Regulations 2013, the Digital Markets, Competition
            and Consumers Act 2024 and the UK Code of Non-broadcast Advertising and Direct &amp;
            Promotional Marketing (CAP Code).
          </p>
        </Clause>
        <Clause n="2.3">
          <p>
            Advertising spend is paid by you, through ad accounts that you own, unless the Deal
            Sheet says otherwise. We will not commit you to any spend without your written approval.
          </p>
        </Clause>
        <Clause n="2.4">
          <p>
            You will approve or comment on campaign content within three Working Days of receiving
            it. We will not publish content using your name, brand, image or voice without your
            approval. You grant us a non-exclusive licence to use them for approved activity during
            the Contract.
          </p>
        </Clause>
      </Section>

      <Section n="3" title="Tracking and attribution">
        <Clause n="3.1">
          <p>
            We will agree with you how Attributable Sales are tracked (for example unique links,
            codes, CRM tags or a shared sales dashboard). You will give us read-only access to the
            sales data we need to check Commission.
          </p>
        </Clause>
        <Clause n="3.2">
          <p>
            If tracking stops working because of a change you make, or if a sale cannot be tracked
            because it was moved away from the agreed route, Commission for the affected period will
            be calculated on a fair and reasonable estimate based on the previous comparable period.
          </p>
        </Clause>
      </Section>

      <Section n="4" title="Statements and payment">
        <Clause n="4.1">
          <p>
            Within ten Working Days after the end of each month, you will send us a statement of
            Attributable Sales and Net Revenue for that month, with supporting data. We will then
            invoice the Commission, and you will pay it within 14 days of the invoice date.
          </p>
        </Clause>
        <Clause n="4.2">
          <p>
            Commission is exclusive of VAT, which (if we are VAT registered) is added at the
            applicable rate. Clause 9 of the terms of business (late payment) applies.
          </p>
        </Clause>
        <Clause n="4.3">
          <p>
            If you refund an Attributable Sale within 60 days of the sale, or the period in the Deal
            Sheet, after we have been paid Commission on it, we will credit the Commission on that
            refund against the next payment due. Later refunds do not reduce Commission.
          </p>
        </Clause>
        <Clause n="4.4">
          <p>
            If the Deal Sheet includes a fixed or minimum fee, it is payable as set out there
            whatever the level of Net Revenue.
          </p>
        </Clause>
      </Section>

      <Section n="5" title="Records and audit">
        <Clause n="5.1">
          <p>
            You will keep complete and accurate records of all Attributable Sales and Net Revenue
            for at least two years after the end of the Tail Period.
          </p>
        </Clause>
        <Clause n="5.2">
          <p>
            Once in any 12-month period, on at least ten Working Days’ notice, we may have an
            independent accountant inspect those records during business hours. The accountant will
            keep them confidential and report only whether Commission has been correctly calculated.
            If there has been an underpayment, you will pay the shortfall with interest. If the
            underpayment is more than 5% for the period checked, you will also pay the reasonable
            cost of the inspection.
          </p>
        </Clause>
      </Section>

      <Section n="6" title="Protecting the commission">
        <Clause n="6.1">
          <p>
            During the Contract and the Tail Period, you will not take any step whose main purpose
            is to avoid paying Commission, such as moving customers we introduced onto a different
            checkout, replacing our codes or links, or contracting directly with a partner or
            distributor we introduced without paying Commission on that revenue.
          </p>
        </Clause>
      </Section>

      <Section n="7" title="Term, ending and the tail period">
        <Clause n="7.1">
          <p>
            The Contract runs for the term in the Deal Sheet. After any minimum term, either of us
            may end it on 30 days’ written notice, unless the Deal Sheet says otherwise. Clause 17
            of the terms of business also applies.
          </p>
        </Clause>
        <Clause n="7.2">
          <p>
            After the Contract ends for any reason, Commission remains payable on Net Revenue from
            Attributable Sales made during the Tail Period that arise from campaigns we launched, or
            customers, partners or distributors we introduced, before the end date. This does not
            apply if you ended the Contract because of our material breach under clause 17.1 of the
            terms of business.
          </p>
        </Clause>
        <Clause n="7.3">
          <p>
            Clauses 4, 5, 6 and 7 continue after the Contract ends until all Commission has been
            paid.
          </p>
        </Clause>
      </Section>

      <Section n="8" title="Relationship">
        <Clause n="8.1">
          <p>
            We are an independent contractor. Sharing revenue does not create a partnership within
            the meaning of the Partnership Act 1890, a joint venture or an employment relationship.
          </p>
        </Clause>
        <Clause n="8.2">
          <p>
            We have no authority to bind you or to conclude contracts in your name, and you decide
            whether to accept any sale. The parties do not intend {LEGAL.tradingName} to act as a
            commercial agent within the meaning of the Commercial Agents (Council Directive)
            Regulations 1993.
          </p>
        </Clause>
        <Clause n="8.3">
          <p>
            Exclusivity applies only if the Deal Sheet says so. Otherwise each of us may work with
            others, subject to the confidentiality duties in the terms of business.
          </p>
        </Clause>
      </Section>

      <Section n="9" title="Customer data">
        <Clause n="9.1">
          <p>
            You are the controller of personal data about your customers. Where we handle it to
            carry out the Deal Sheet activities, we do so as your processor under clause 13 of the
            terms of business.
          </p>
        </Clause>
      </Section>
    </LegalLayout>
  );
}
