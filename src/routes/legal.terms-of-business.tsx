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

const PATH = "/legal/terms-of-business";

export const Route = createFileRoute("/legal/terms-of-business")({
  head: () =>
    legalHead(
      PATH,
      "Terms of business",
      "The contract terms for OffTempo services: the OffTempo Review, Sprints, Transformations and Partner retainers.",
    ),
  component: TermsOfBusiness,
});

const link = "underline underline-offset-4";

function TermsOfBusiness() {
  return (
    <LegalLayout
      path={PATH}
      title="Terms of business"
      intro={
        <>
          <p>
            These terms apply to every service we provide. Together with your Order they form the
            contract between us. Please read clause 5 (what we are responsible for) and clause 16
            (limits on liability) in particular.
          </p>
          <p className="text-base text-muted-foreground">
            We work only with businesses. By placing an Order you confirm you are acting for the
            purposes of your trade, business or profession and not as a consumer.
          </p>
        </>
      }
    >
      <Section n="1" title="Definitions">
        <Clause n="1.1">
          <p>In these terms:</p>
          <List
            items={[
              <>
                <strong>“we”</strong>, <strong>“us”</strong> and{" "}
                <strong>“{LEGAL.tradingName}”</strong> mean <WhoWeAre />;
              </>,
              <>
                <strong>“you”</strong> means the business named in the Order;
              </>,
              <>
                <strong>“Order”</strong> means the proposal, statement of work, booking or checkout
                page that describes the Services, Charges and timings and that you accept;
              </>,
              <>
                <strong>“Services”</strong> means the services described in the Order, and{" "}
                <strong>“Deliverables”</strong> means the reports, plans, designs, copy, code and
                other materials we create for you as part of them;
              </>,
              <>
                <strong>“Charges”</strong> means the fees in the Order, including any revenue share
                or commission;
              </>,
              <>
                <strong>“Contract”</strong> means the Order and these terms (and, where the Order
                includes a revenue share or commission, our{" "}
                <a className={link} href="/legal/revenue-share">
                  revenue share terms
                </a>
                ); and
              </>,
              <>
                <strong>“Working Day”</strong> means a day other than a Saturday, Sunday or bank
                holiday in England.
              </>,
            ]}
          />
        </Clause>
        <Clause n="1.2">
          <p>
            Headings do not affect interpretation. “Including” means “including without limitation”.
            “In writing” includes email.
          </p>
        </Clause>
      </Section>

      <Section n="2" title="How the contract is formed">
        <Clause n="2.1">
          <p>
            The Contract starts when you accept an Order by signing it, confirming acceptance in
            writing, or paying for it, whichever happens first.
          </p>
        </Clause>
        <Clause n="2.2">
          <p>
            If the documents conflict, they take priority in this order: the Order, the revenue
            share terms (if they apply), then these terms. Any terms you put forward, such as on a
            purchase order, do not apply unless we agree them in writing.
          </p>
        </Clause>
        <Clause n="2.3">
          <p>
            A quotation or proposal is valid for 30 days from its date unless it says otherwise.
          </p>
        </Clause>
      </Section>

      <Section n="3" title="Our services">
        <Clause n="3.1">
          <p>
            The Order sets out the scope of each engagement. Unless it says otherwise, the following
            applies:
          </p>
          <List
            items={[
              <>
                <strong>OffTempo Review.</strong> A fixed-fee diagnostic of your business, delivered
                as a written report with a walkthrough call. We start work when we have your payment
                and the information we ask for, and deliver within the time stated in the Order.
              </>,
              <>
                <strong>Founding Reviews.</strong> Where we agree to provide a Review free of charge
                in return for feedback, you agree to give us honest written feedback within 30 days
                of delivery and allow us to publish it, with your approval of the final wording,
                under clause 14. You are not obliged to say anything positive. When we publish it we
                will make clear that the Review was provided free.
              </>,
              <>
                <strong>Sprint.</strong> A fixed-scope, fixed-fee project over a set period, with
                the Deliverables listed in the Order.
              </>,
              <>
                <strong>Transformation.</strong> A larger programme of work delivered in stages or
                milestones, as set out in the Order.
              </>,
              <>
                <strong>Partner retainer.</strong> Ongoing services each month, up to the time or
                scope in the Order, for an initial minimum term and then month to month.
              </>,
            ]}
          />
        </Clause>
        <Clause n="3.2">
          <p>
            Free calls, Spectrum Scans and other free material we provide before an Order are
            covered by our{" "}
            <a className={link} href="/legal/website-terms">
              website terms of use
            </a>
            , not this Contract.
          </p>
        </Clause>
      </Section>

      <Section n="4" title="Our commitments">
        <Clause n="4.1">
          <p>We will:</p>
          <List
            items={[
              "perform the Services with the reasonable care and skill of a competent provider of similar services;",
              "use reasonable endeavours to meet the dates in the Order, although dates are estimates unless the Order says a date is fixed;",
              "comply with the laws that apply to how we perform the Services; and",
              "tell you promptly if we become aware of anything likely to delay the Services or affect their quality.",
            ]}
          />
        </Clause>
        <Clause n="4.2">
          <p>
            We may use carefully selected subcontractors. We remain responsible for work they do for
            you as if we had done it ourselves.
          </p>
        </Clause>
      </Section>

      <Section n="5" title="What we are responsible for: results, forecasts and opinions">
        <Clause n="5.1">
          <p>
            Our obligation is to perform the Services described in the Order to the standard in
            clause 4.1. It is not an obligation to achieve any particular commercial result, such as
            a level of revenue, profit, enquiries, conversions, search ranking, partner sign-ups or
            visibility in AI-generated answers, unless the Order expressly sets out that result as a
            contractual commitment with a stated measure and timeframe.
          </p>
        </Clause>
        <Clause n="5.2">
          <p>
            You acknowledge that commercial results depend on matters outside our control, including
            your decisions and how you implement our recommendations, your products, pricing and
            team, your market and competitors, and the rules and algorithms of third-party platforms
            such as search engines, social networks, marketplaces and AI services.
          </p>
        </Clause>
        <Clause n="5.3">
          <p>
            Forecasts, projections, estimates, benchmarks, scores (including the Momentum Index) and
            examples of results achieved for other clients are given honestly and on the information
            available to us at the time. They are statements of opinion and do not form a warranty,
            condition or other term of the Contract.
          </p>
        </Clause>
        <Clause n="5.4">
          <p>
            Our recommendations are commercial and strategic. We do not give legal, regulatory, tax,
            accounting or investment advice. Where a recommendation touches on those areas (for
            example, advertising claims, data protection or employment), you are responsible for
            getting specialist advice before acting on it.
          </p>
        </Clause>
      </Section>

      <Section n="6" title="Your commitments">
        <Clause n="6.1">
          <p>You will:</p>
          <List
            items={[
              "give us accurate, complete and timely information, and tell us promptly if it changes;",
              "give us the access we reasonably need to your systems, accounts, website, analytics and people;",
              "name a decision-maker who can approve work and respond within five Working Days;",
              "make sure that anything you give us to use (text, images, logos, data, customer lists) does not infringe anyone’s rights and that you have any permissions and consents needed for us to use it, including under data protection law;",
              "review Deliverables before publishing or relying on them, and take responsibility for the final content you publish, including that your advertising and product claims are accurate and lawful; and",
              "pay the Charges on time.",
            ]}
          />
        </Clause>
        <Clause n="6.2">
          <p>
            If we are prevented or delayed from performing the Services because you have not met
            these commitments, we will not be liable for that delay or failure, the timetable will
            be extended accordingly, and we may charge you for reasonable costs we incur as a
            result, which we will tell you about in advance where we can.
          </p>
        </Clause>
      </Section>

      <Section n="7" title="Changes to the scope">
        <Clause n="7.1">
          <p>
            Either of us may ask to change the scope of the Services. We will tell you in writing
            how the change affects the Charges and timings. No change is binding until we have both
            agreed it in writing.
          </p>
        </Clause>
      </Section>

      <Section n="8" title="Charges and payment">
        <Clause n="8.1">
          <p>Unless the Order says otherwise:</p>
          <List
            items={[
              "the OffTempo Review is paid in full in advance;",
              "a Sprint is paid 50% on acceptance of the Order and 50% on delivery;",
              "a Transformation is paid by the milestones set out in the Order; and",
              "a Partner retainer is paid monthly in advance.",
            ]}
          />
        </Clause>
        <Clause n="8.2">
          <p>
            Charges are in pounds sterling and exclude VAT, which (if we are VAT registered) you
            will pay at the applicable rate on receipt of a valid VAT invoice.
          </p>
        </Clause>
        <Clause n="8.3">
          <p>
            Invoices are payable within 14 days of the invoice date, in cleared funds, to the
            account on the invoice. You will reimburse reasonable expenses that the Order says are
            chargeable or that you have approved in advance. Third-party costs such as advertising
            spend, software subscriptions, stock imagery and printing are yours unless the Order
            says otherwise.
          </p>
        </Clause>
        <Clause n="8.4">
          <p>
            You must pay all Charges in full without any set-off, counterclaim, deduction or
            withholding, except as required by law.
          </p>
        </Clause>
      </Section>

      <Section n="9" title="Late payment">
        <Clause n="9.1">
          <p>
            If you pay late, we may charge interest and fixed-sum compensation under the Late
            Payment of Commercial Debts (Interest) Act 1998, currently interest at 8% a year above
            the Bank of England base rate, accruing daily from the due date until payment.
          </p>
        </Clause>
        <Clause n="9.2">
          <p>
            If an invoice remains unpaid seven days after we have sent you written notice that it is
            overdue, we may suspend the Services until it is paid. Timings will be extended by the
            period of suspension.
          </p>
        </Clause>
      </Section>

      <Section n="10" title="Cancelling and rescheduling">
        <Clause n="10.1">
          <p>
            <strong>Review.</strong> You may cancel a Review and receive a full refund at any time
            before we start work. Once we have started, the fee is non-refundable, except where we
            have failed to deliver the Review in line with this Contract.
          </p>
        </Clause>
        <Clause n="10.2">
          <p>
            <strong>Sprints and Transformations.</strong> You may cancel by giving us written
            notice. You will pay for all work done up to the date of cancellation, any
            non-cancellable third-party costs we have committed to, and any cancellation fee set out
            in the Order. We will refund any amount you have paid in advance for work not yet done.
          </p>
        </Clause>
        <Clause n="10.3">
          <p>
            <strong>Partner retainers.</strong> A retainer continues for the minimum term in the
            Order (or three months if none is stated) and then month to month. Either of us may end
            it by giving at least 30 days’ written notice, to expire no earlier than the end of the
            minimum term.
          </p>
        </Clause>
        <Clause n="10.4">
          <p>
            We may reschedule a session with reasonable notice. If you miss a session without giving
            at least one Working Day’s notice, we may treat it as delivered.
          </p>
        </Clause>
      </Section>

      <Section n="11" title="Intellectual property">
        <Clause n="11.1">
          <p>
            When you have paid the Charges for them in full, we assign to you the intellectual
            property rights in the Deliverables created specifically for you, other than our
            Background Materials. Until then, you have a licence to use the Deliverables for the
            purposes of the Services.
          </p>
        </Clause>
        <Clause n="11.2">
          <p>
            <strong>“Background Materials”</strong> means everything we owned or developed
            independently of the Contract, and our general know-how, methods, frameworks, templates,
            tools and software, including the OffTempo Approach, the Momentum Index and the Spectrum
            Scan. We keep ownership of them. To the extent they are built into a Deliverable, we
            grant you a non-exclusive, perpetual, royalty-free licence to use them as part of that
            Deliverable for your own business.
          </p>
        </Clause>
        <Clause n="11.3">
          <p>
            Third-party materials in a Deliverable (such as fonts, stock images, plug-ins or
            software libraries) are subject to their owners’ licence terms, which we will tell you
            about.
          </p>
        </Clause>
        <Clause n="11.4">
          <p>
            You keep ownership of everything you give us. You grant us a licence to use it only to
            perform the Services.
          </p>
        </Clause>
      </Section>

      <Section n="12" title="Confidentiality">
        <Clause n="12.1">
          <p>
            Each of us will keep the other’s confidential information secret and use it only to
            perform or receive the Services. Confidential information includes business plans,
            financial and sales figures, customer and partner details and anything marked or clearly
            confidential.
          </p>
        </Clause>
        <Clause n="12.2">
          <p>
            This does not apply to information that is or becomes public other than through a breach
            of this clause, that the recipient already had or develops independently, or that must
            be disclosed by law or by a regulator (in which case the recipient will, where allowed,
            tell the other first).
          </p>
        </Clause>
        <Clause n="12.3">
          <p>
            Each of us may share confidential information with its own staff, subcontractors and
            professional advisers who need to know it and are bound by equivalent duties. This
            clause continues for five years after the Contract ends.
          </p>
        </Clause>
      </Section>

      <Section n="13" title="Data protection">
        <Clause n="13.1">
          <p>
            Each of us will comply with the UK GDPR and the Data Protection Act 2018. Our{" "}
            <a className={link} href="/legal/privacy">
              privacy notice
            </a>{" "}
            explains how we use personal data about your staff and contacts as a controller.
          </p>
        </Clause>
        <Clause n="13.2">
          <p>
            Where we process personal data on your behalf as your processor, you are the controller
            and we will, as required by Article 28(3) of the UK GDPR:
          </p>
          <List
            items={[
              "process it only on your documented instructions (which include this Contract), unless the law requires otherwise;",
              "make sure anyone who processes it is bound by confidentiality;",
              "keep it secure with appropriate technical and organisational measures under Article 32;",
              "engage a sub-processor only with your general authorisation, which you give by entering into the Contract for the providers listed in our privacy notice; tell you of any intended change so you can object; and impose the same data protection obligations on them;",
              "help you, taking into account the nature of the processing, to respond to requests from individuals and to meet your obligations on security, breach notification, impact assessments and consultation with the ICO;",
              "tell you without undue delay after becoming aware of a personal data breach;",
              "at your choice, delete or return the data at the end of the Services, unless the law requires us to keep it; and",
              "make available the information you reasonably need to show compliance with Article 28, and allow for and contribute to reasonable audits on reasonable notice.",
            ]}
          />
        </Clause>
        <Clause n="13.3">
          <p>
            The subject matter, duration, nature and purpose of the processing, the types of
            personal data and the categories of individuals are those needed to perform the Services
            as described in the Order. You confirm that you have a lawful basis, and have given any
            notices, for us to process that data.
          </p>
        </Clause>
      </Section>

      <Section n="14" title="Publicity and case studies">
        <Clause n="14.1">
          <p>
            We may name you as a client and describe the general nature of our work. We will not
            publish a case study, testimonial, quotation, logo use or any of your figures (such as
            revenue, enquiries or partner numbers) without your prior written approval of the final
            wording, which you will not unreasonably withhold.
          </p>
        </Clause>
      </Section>

      <Section n="15" title="Third-party platforms and AI tools">
        <Clause n="15.1">
          <p>
            Where the Services involve third-party platforms (such as website builders, ad networks,
            social networks, payment or email services), your use of those platforms is governed by
            their own terms, and we are not responsible for their availability, changes to their
            rules or algorithms, or decisions they take about your accounts.
          </p>
        </Clause>
        <Clause n="15.2">
          <p>
            We may use AI tools to help with research, analysis and drafting. A person at{" "}
            {LEGAL.tradingName} reviews all Deliverables, and we will not put your confidential
            information into any tool whose terms allow the provider to train its models on it.
          </p>
        </Clause>
      </Section>

      <Section n="16" title="Limits on liability">
        <Clause n="16.1">
          <p>
            Nothing in the Contract limits or excludes either party’s liability for: (a) death or
            personal injury caused by its negligence or that of its employees, agents or
            subcontractors; (b) fraud or fraudulent misrepresentation; or (c) any other liability
            that cannot be limited or excluded under the law of England and Wales, including under
            section 2(1) of the Unfair Contract Terms Act 1977.
          </p>
        </Clause>
        <Clause n="16.2">
          <p>
            Nothing in the Contract limits your obligation to pay the Charges, or either party’s
            liability for breach of clause 11 (intellectual property) or clause 12
            (confidentiality).
          </p>
        </Clause>
        <Clause n="16.3">
          <p>
            Subject to clauses 16.1 and 16.2, neither party will be liable to the other, whether in
            contract, tort (including negligence), breach of statutory duty, misrepresentation or
            otherwise, for any: (a) loss of profits; (b) loss of sales, revenue or business; (c)
            loss of anticipated savings; (d) loss of business opportunity, goodwill or reputation;
            (e) loss or corruption of data or information; or (f) indirect or consequential loss, in
            each case arising under or in connection with the Contract.
          </p>
        </Clause>
        <Clause n="16.4">
          <p>
            Subject to clauses 16.1 and 16.2, our total liability to you arising under or in
            connection with the Contract, whether in contract, tort (including negligence), breach
            of statutory duty, misrepresentation or otherwise, is limited to the total Charges paid
            and payable by you under the Contract in the 12 months before the event giving rise to
            the claim. For a Founding Review provided free of charge, it is limited to £495.
          </p>
        </Clause>
        <Clause n="16.5">
          <p>
            Except as expressly set out in the Contract, all conditions, warranties and other terms
            implied by statute or common law are excluded to the fullest extent permitted by law.
            This does not exclude the term implied by section 13 of the Supply of Goods and Services
            Act 1982 that we will carry out the Services with reasonable care and skill.
          </p>
        </Clause>
        <Clause n="16.6">
          <p>
            You must bring any claim within two years of the date on which you became aware, or
            ought reasonably to have become aware, of the facts giving rise to it, and in any event
            within six years of the event concerned.
          </p>
        </Clause>
        <Clause n="16.7">
          <p>
            Both parties have had the opportunity to consider these limits, which reflect the
            Charges, the allocation of risk in clause 5, and the insurance each party can reasonably
            obtain. They are intended to satisfy the requirement of reasonableness in sections 3 and
            11 of the Unfair Contract Terms Act 1977.
          </p>
        </Clause>
      </Section>

      <Section n="17" title="Ending the contract">
        <Clause n="17.1">
          <p>Either of us may end the Contract immediately by written notice if the other:</p>
          <List
            items={[
              "commits a material breach that cannot be remedied, or does not remedy a remediable breach within 14 days of being asked to in writing;",
              "fails to pay an undisputed amount within 30 days of the due date (where you are the party in breach); or",
              "becomes insolvent, enters administration, liquidation, a voluntary arrangement or bankruptcy, stops trading, or anything similar happens in any jurisdiction.",
            ]}
          />
        </Clause>
        <Clause n="17.2">
          <p>When the Contract ends:</p>
          <List
            items={[
              "you will pay for all Services performed and expenses incurred up to the end date, and our outstanding invoices become payable immediately;",
              "we will hand over Deliverables you have paid for, and each of us will return or destroy the other’s confidential information on request, subject to clause 13; and",
              "clauses that by their nature are meant to continue (including clauses 5, 9, 11, 12, 13, 14, 16 and 19) continue to apply.",
            ]}
          />
        </Clause>
      </Section>

      <Section n="18" title="Events outside our control">
        <Clause n="18.1">
          <p>
            Neither of us is liable for delay or failure caused by events beyond our reasonable
            control, such as illness of key personnel, failure of a third-party platform or utility,
            cyber attack, natural disaster or government action. The affected party will tell the
            other promptly and do what it reasonably can to limit the effect. If the event continues
            for more than 30 days, either of us may end the Contract by written notice, and you will
            pay for work done up to that point.
          </p>
        </Clause>
      </Section>

      <Section n="19" title="General">
        <Clause n="19.1">
          <p>
            <strong>Entire agreement.</strong> The Contract is the entire agreement between us about
            its subject matter. Each of us agrees that it has not relied on any statement,
            representation or promise not set out in the Contract, and will have no remedy for one.
            Nothing in this clause limits liability for fraud. This clause is subject to section 3
            of the Misrepresentation Act 1967.
          </p>
        </Clause>
        <Clause n="19.2">
          <p>
            <strong>Variation.</strong> A change to the Contract is only binding if agreed in
            writing by both of us.
          </p>
        </Clause>
        <Clause n="19.3">
          <p>
            <strong>Assignment.</strong> Neither of us may transfer the Contract without the other’s
            written consent, which will not be unreasonably withheld, except that we may transfer it
            to a company we control or that takes over our business.
          </p>
        </Clause>
        <Clause n="19.4">
          <p>
            <strong>Relationship.</strong> We are independent contractors. Nothing in the Contract
            creates a partnership, joint venture, agency or employment relationship, and neither of
            us may bind the other.
          </p>
        </Clause>
        <Clause n="19.5">
          <p>
            <strong>Notices.</strong> Notices under the Contract must be in writing and may be sent
            by email: to us at <Fill k="email" />, and to you at the email address in the Order. An
            email notice is treated as received at 9am on the next Working Day after it is sent.
          </p>
        </Clause>
        <Clause n="19.6">
          <p>
            <strong>Waiver and severance.</strong> A delay in exercising a right is not a waiver of
            it. If any provision is found invalid or unenforceable, it will be modified to the
            minimum extent needed to make it enforceable, and the rest of the Contract is not
            affected.
          </p>
        </Clause>
        <Clause n="19.7">
          <p>
            <strong>Third parties.</strong> No one other than the parties has any right under the
            Contracts (Rights of Third Parties) Act 1999 to enforce any term of the Contract.
          </p>
        </Clause>
        <Clause n="19.8">
          <p>
            <strong>Electronic signature.</strong> The Contract may be accepted and signed
            electronically, and in counterparts.
          </p>
        </Clause>
        <Clause n="19.9">
          <p>
            <strong>Disputes.</strong> If a dispute arises, we will both first try in good faith to
            resolve it by discussion between senior people within 14 days. This does not stop either
            of us seeking urgent relief from a court.
          </p>
        </Clause>
        <Clause n="19.10">
          <p>
            <strong>Law and jurisdiction.</strong> The Contract and any dispute or claim (including
            non-contractual disputes or claims) arising out of or in connection with it are governed
            by the law of {LEGAL.governingLaw}, and the courts of England and Wales have exclusive
            jurisdiction.
          </p>
        </Clause>
      </Section>
    </LegalLayout>
  );
}
