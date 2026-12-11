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
  stripePaymentLink: "/#start", // Stripe payment link for the £495 Review
  linkedIn: "", // e.g. "https://www.linkedin.com/in/..."
  callOffer: "Free 30-minute call",
  price: "£495",
  category: "Business Growth Studio",
  tagline: "Find what’s slowing the business down. Build what moves it forward.",
  method: "The OffTempo Approach",
  methodShorthand:
    "Diagnose where momentum is lost, focus on what matters, build what moves the business forward, connect systems and teams, improve from evidence.",
  layers: ["Diagnose", "Focus", "Build", "Connect", "Improve"] as const,
  reviewOffer: "OffTempo Review",
  transformationOffer: "OffTempo Transformation",
  /** Echo wordmark — your export (RGBA, do not re-process) */
  logoEcho: "/offtempo-wordmark-echo.png",
  logo: "/offtempo-wordmark-echo.png",
  /** O mark — your export (RGBA, nav + light UI) */
  mark: "/offtempo-mark.png",
  markDark: "/offtempo-mark.png",
  heroVisual: "/offtempo-hero-visual.jpg",
} as const;