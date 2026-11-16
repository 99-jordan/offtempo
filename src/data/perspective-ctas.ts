import { resolvePerspectiveSlug } from "@/data/perspective-slugs";

export type PerspectiveCta = {
  /** Closing line on the article page */
  teaser: string;
  buttonLabel: string;
  /** When set, article CTA links to general enquiry instead of Review /next flow */
  enquiryOnly?: boolean;
  page: {
    headline: string;
    subhead?: string;
    body: string;
    detail?: string;
  };
};

export const PERSPECTIVE_CTAS: Record<string, PerspectiveCta> = {
  "your-business-is-better-than-the-internet-makes-it-look": {
    teaser:
      "Your business may not need to become better. It may need to become easier to recognise.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Become easier to recognise online",
      subhead: "Close the gap between the work you've built and how you're understood.",
      body:
        "The OffTempo Review maps how your business is represented, understood and chosen — then names the highest-leverage changes, not a shopping list of tactics.",
      detail:
        "You'll receive a Momentum Index, three priority opportunities and a recommended path. Fixed scope. Evidence-led.",
    },
  },
  "being-found-is-no-longer-the-same-as-being-understood": {
    teaser: "Visibility gets you considered. Clarity gives people a reason to keep considering you.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Be found accurately — not just often",
      body:
        "The Review maps how people and systems currently describe your business, where information diverges, and what to fix first.",
      detail: "Being mentioned for the wrong reasons is not a win.",
    },
  },
  "five-stars-arent-a-trust-strategy": {
    teaser:
      "A reputation tells people you've done good work. Good proof helps them understand why that work matters to them.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Turn reputation into proof people can use",
      body:
        "The Review shows whether your best evidence — cases, outcomes, specialist work — is visible when someone is deciding, not buried on a forgotten page.",
      detail: "Proof belongs at the point of decision.",
    },
  },
  "your-website-doesnt-need-a-redesign-it-needs-a-diagnosis": {
    teaser: "A new website is only progress when it solves an old problem.",
    buttonLabel: "Start with diagnosis",
    page: {
      headline: "Find the prescription before the project",
      body:
        "The Review is the diagnosis: what the site and surrounding surfaces are failing to do for the business you run today.",
      detail:
        "Sometimes the answer is copy and structure. Sometimes it is a rebuild. You should know which before you sign a build contract.",
    },
  },
  "the-referral-isnt-the-sale": {
    teaser:
      "Word of mouth opens the door. What people find next helps determine whether they walk through it.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Support the referral with a presence that validates it",
      body:
        "The Review shows what a referred prospect will find when they look you up — and what to align so confidence survives that search.",
      detail: "Built for businesses whose work is better than their public story.",
    },
  },
  "more-traffic-wont-fix-the-wrong-attention": {
    teaser: "Attention is an opportunity. It is not an outcome.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Separate traffic from qualified demand",
      body:
        "The Review traces where interest is created, where it leaks, and whether the problem is reach, relevance or conversion.",
      detail: "Stop paying to amplify the wrong issue.",
    },
  },
  "your-contact-page-is-where-confidence-goes-to-die": {
    teaser:
      "Someone who has decided to contact your business shouldn't have to work out how your business wants to be contacted.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Fix the last step — and the steps before it",
      body:
        "The Review includes the enquiry journey: whether the next action is obvious, what friction exists, and what you need to measure to improve it.",
      detail: "Qualified enquiries beat a louder inbox.",
    },
  },
  "another-blog-post-wont-make-you-an-authority": {
    teaser:
      "Don't publish to prove your business is active. Publish to show why your business is worth listening to.",
    buttonLabel: "Explore the OffTempo Review",
    page: {
      headline: "Authority is retrieved, not declared",
      body:
        "The Review assesses position and proof together: whether the market can understand what you stand for, and whether your strongest thinking is visible anywhere useful.",
      detail: "Start with what the internet actually says about you today.",
    },
  },
  "the-most-expensive-words-in-marketing-weve-always-done-it-this-way": {
    teaser: "The most expensive words in marketing are the ones that end the conversation before it starts.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Challenge assumptions before you scale spend",
      body:
        "The Review examines how your business is positioned and chosen today — so the next investment targets the real gap, not a familiar habit.",
      detail: "Fixed scope. Evidence-led. No obligation to proceed to transformation work.",
    },
  },
  "the-best-idea-in-the-room-might-be-the-one-nobody-heard": {
    teaser: "The best idea in the room might already work for you. It might simply be the one nobody heard.",
    buttonLabel: "Discuss Team Intelligence & Alignment",
    enquiryOnly: true,
    page: {
      headline: "Use the intelligence you already employ",
      body:
        "Team Intelligence & Alignment examines how ideas move through your business — and what must change for frontline experience to shape decisions, communication and growth.",
      detail: "Request a conversation below. We will respond personally.",
    },
  },
  "your-marketing-isnt-broken-your-assumptions-might-be": {
    teaser: "Until you look, you are optimising a guess.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Test what you take for granted",
      body:
        "An independent diagnosis of positioning, representation, discovery and choice — before you fund another round of activity.",
      detail: "Momentum Index. Priority opportunities. Recommended transformation path.",
    },
  },
  "seo-vs-aeo-vs-geo-what-actually-matters-in-2026": {
    teaser:
      "When someone — or something — tries to understand your market, does your business become part of the answer?",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Build a search and knowledge footprint worth citing",
      body:
        "The Review maps how you're discovered, described and compared across search and AI surfaces — then prioritises what to fix first.",
      detail: "Digital Growth & AI Search — diagnosis before tactics.",
    },
  },
  "your-crm-isnt-your-sales-system": {
    teaser: "Software records the journey. Your system decides whether it works.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Find where opportunities disappear",
      body:
        "We map capture, qualification, progression and follow-up — then design the sales system your CRM should support.",
      detail: "Sales & Pipeline System — clarity before automation.",
    },
  },
  "why-buyers-decide-who-they-trust-before-they-speak-to-sales": {
    teaser:
      "By the time someone books a call, they may already have a favourite. Marketing's job is to earn that place earlier.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Become easier to remember — and easier to buy",
      body:
        "The Review connects positioning, proof and presence to the buying situations you need to own.",
      detail: "Brand & Commercial Positioning — before the shortlist is set.",
    },
  },
  "service-business-positioning": {
    teaser:
      "If your homepage could belong to any competitor, positioning — not copy — is usually what’s missing.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Make relevance obvious",
      body:
        "The Review pressure-tests who you serve, what you’re for and how you’re different — before you rewrite another line of marketing.",
      detail: "Brand & Positioning — decisions first, language second.",
    },
  },
  "marketing-attribution-service-businesses": {
    teaser: "Dashboards assign credit. They rarely tell you what to fund next.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Separate measurement from judgement",
      body:
        "We map how demand is created, captured and converted — so you can invest with clearer evidence.",
      detail: "Marketing Engine — attribution without vanity metrics.",
    },
  },
  "why-good-websites-lose-enquiries": {
    teaser: "Traffic without enquiries is often a journey problem, not a traffic problem.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Find where the path breaks",
      body:
        "The Review diagnoses mobile friction, unclear services and form barriers — the leaks a redesign alone won’t fix.",
      detail: "Digital Growth & AI Search — conversion before campaigns.",
    },
  },
  "what-makes-a-sales-proposal-win": {
    teaser: "A proposal should make the decision easier — not just look impressive.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Align scope, price and proof",
      body:
        "We connect pipeline discipline, qualification and proposal design so late-stage deals don’t stall on confusion.",
      detail: "Sales & Pipeline — clarity buyers can defend internally.",
    },
  },
  "hidden-cost-inconsistent-marketing": {
    teaser:
      "Consistency is not how often you appear. It's how little of your good work gets lost between appearances.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Build a marketing rhythm that survives delivery",
      body:
        "The Review maps where ideas stall, where expertise never reaches the market, and what to fix before you add another calendar.",
      detail: "Marketing Engine — continuity before volume.",
    },
  },
  "what-customers-pay-more-for": {
    teaser: "A higher price needs a difference buyers can identify — not just confidence in your own craft.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Test what buyers will pay for",
      body:
        "We connect positioning, proof and commercial language so premium pricing is defensible before it goes on the website.",
      detail: "Brand & Positioning — value before the quote.",
    },
  },
  "website-accessibility-for-businesses": {
    teaser: "Accessibility is what people can do on your site — not how inclusive it looks in a screenshot.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Find barriers before they become complaints",
      body:
        "The Review includes whether critical journeys work for keyboard, assistive tech and real user needs — not just visual polish.",
      detail: "Digital Growth — usable journeys, not vanity scores.",
    },
  },
  "customer-retention-vs-acquisition-service-businesses": {
    teaser: "Acquisition has visible milestones. Retention often only becomes visible when something goes wrong.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "See the economics of who you already serve",
      body:
        "The Review connects pipeline obsession with relationship value — so growth decisions aren't driven by the loudest funnel metric.",
      detail: "Strategy — retention and acquisition in the same picture.",
    },
  },
  "b2b-email-marketing-what-works": {
    teaser: "Email works when it earns a place in someone's working day — not when the list gets bigger.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Make email part of a system",
      body:
        "The Review covers consent, relevance, handoffs and follow-up so email supports pipeline instead of filling inboxes.",
      detail: "Marketing Engine — permission-aware distribution.",
    },
  },
  "lead-response-time-research": {
    teaser: "Speed matters. Being meaningfully available matters more.",
    buttonLabel: "Start with the OffTempo Review",
    page: {
      headline: "Set a response promise you can keep",
      body:
        "The Review maps capture, ownership and follow-through so enquiries don't die in the gap between automation and human action.",
      detail: "Sales & Pipeline — evidence-led response design.",
    },
  },
};

export function getPerspectiveCta(slug: string): PerspectiveCta | undefined {
  return PERSPECTIVE_CTAS[resolvePerspectiveSlug(slug)];
}
