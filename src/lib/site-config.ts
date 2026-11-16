export const SITE = {
  name: "OffTempo",
  founder: "Jordan Yussuf",
  location: "London, United Kingdom",
  contactEmail: "",
  bookingLink: "/#start",
  stripePaymentLink: "/#start",
  linkedIn: "",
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