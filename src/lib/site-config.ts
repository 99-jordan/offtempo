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
  stripePaymentLink: "/#start", // Stripe payment link for the £495 Review
  linkedIn: "", // e.g. "https://www.linkedin.com/in/..."
  callOffer: "Free 30-minute call",
  price: "£495",
  category: "Creative Commercial Studio",
  tagline: "We find the opportunity you can’t see from inside. Then we build it.",
  audience: "For founders at the start of something: a new startup, a new chapter, a new market.",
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