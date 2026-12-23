export const SITE = {
  name: "OffTempo",
  founder: "Jordan Yussuf",
  location: "London, United Kingdom",
  /**
   * TODO(Jordan): fill these four before going live.
   * Until a link is set, the buttons fall back to the enquiry form (/#start)
   * and the footer hides the empty email and LinkedIn.
   */
  contactEmail: "", // e.g. "hello@offtempo.com"
  bookingLink: "/#start", // calendar link for the free 30-minute call
  /**
   * The on-page booking calendar reads real free times from Cal.com, which is
   * connected to Jordan's Google Calendar: bookings land in Google Calendar
   * with a Meet link and an email invite. Set the Cal.com username (and the
   * event's slug) to switch it on. Until then the calendar takes requests,
   * saved to `enquiries`, for Jordan to confirm by email.
   */
  calcom: { username: "", eventSlug: "free-call" },
  stripePaymentLink: "/#start", // Stripe payment link for Blind Spot (£1,500)
  linkedIn: "", // e.g. "https://www.linkedin.com/in/..."
  callOffer: "Free 30-minute call",
  price: "£1,500",
  category: "Creative Commercial Studio",
  tagline: "We find the opportunity you can’t see from inside. Then we build it.",
  audience:
    "For founders who know there's more in the business. We find the revenue hiding between your product, offer, marketing and sales.",
  method: "The OffTempo Approach",
  methodShorthand:
    "Diagnose where momentum is lost, focus on what matters, build what moves the business forward, connect systems and teams, improve from evidence.",
  layers: ["Diagnose", "Focus", "Build", "Connect", "Improve"] as const,
  reviewOffer: "Blind Spot",
  transformationOffer: "Full Spectrum",
  partnerOffer: "Lighthouse",
  buildPrice: "£1,950",
  partnerPrice: "£2,500",
  /** Founding Partner deal: lower fee, bigger share, for the first clients. */
  foundingPlaces: 3,
  /** Show the Blind Spot refund and Full Spectrum terms on the homepage (Jordan, 19 Dec). */
  showGuarantees: true,
  /** Logo kit v2 (Jordan, 23 Dec), full kit in /public/brand. "-light" = for light backgrounds. */
  logoEcho: "/brand/offtempo-wordmark-echo-light.svg",
  logo: "/brand/offtempo-wordmark-ink.svg",
  logoEchoDark: "/brand/offtempo-wordmark-echo-dark.svg",
  /**
   * Negative logo (Jordan, 23 Dec, trial): the logo is drawn with a difference
   * blend, so it shows the negative of whatever is behind it. Set to false to
   * go straight back to the normal logo. Jordan (23 Dec): keep it off; the header O
   * instead splits between its light and dark versions exactly at a band's edge.
   */
  logoBlend: false,
  /** O mark: echo version on light UI, echo-dark on navy */
  mark: "/brand/offtempo-icon-echo-light.svg",
  markDark: "/brand/offtempo-icon-echo-dark.svg",
  heroVisual: "/offtempo-hero-visual.jpg",
} as const;