import { Link } from "@tanstack/react-router";
import { ArrowRight, Layers, Search, TrendingUp } from "lucide-react";
import { BookCall } from "@/components/site/BookCall";
import { SITE } from "@/lib/site-config";
import { OT } from "@/lib/offtempo-palette";

const HERO_LEDE = SITE.audience;

const HERO_PATH = [
  {
    title: "Find",
    body: "The revenue nobody else spotted.",
    Icon: Search,
  },
  {
    title: "Connect",
    body: "The ideas, partners and people even the founder missed.",
    Icon: Layers,
  },
  {
    title: "Build",
    body: "The offer, the site, the sales system and the launch.",
    Icon: TrendingUp,
  },
] as const;

/** Display line breaks for the hero headline (SITE.tagline stays the plain sentence for meta). */
const HERO_LINES = ["We find the opportunity", "you can’t see from inside.", "Then we build it."] as const;

function HeroHeadline() {
  return (
    <h1 className="home-hero__title" aria-label={SITE.tagline}>
      {HERO_LINES.map((line) => (
        <span key={line} className="home-hero__title-line" aria-hidden>
          {line}
        </span>
      ))}
    </h1>
  );
}

export function HomeHero() {
  return (
    <section className="home-hero" style={{ backgroundColor: OT.cream, color: OT.ink }}>
      <div className="home-hero__shell">
        <HeroVisual />

        <div className="home-hero__copy">
          <div className={`home-hero__brand${SITE.logoBlend ? " is-blend" : ""}`}>
            <img
              src={SITE.logoBlend ? SITE.logoEchoDark : SITE.logoEcho}
              alt={SITE.name}
              className="home-hero__wordmark"
              width={1024}
              height={341}
              fetchPriority="high"
            />
            <p className="home-hero__category">{SITE.category}</p>
          </div>

          <HeroHeadline />

          <p className="home-hero__lede">{HERO_LEDE}</p>

          <div className="home-hero__ctas">
            <BookCall className="home-hero__cta home-hero__cta--primary">
              Book a free call
              <ArrowRight className="h-4 w-4" aria-hidden />
            </BookCall>
            <Link to="/" hash="transformations" className="home-hero__cta home-hero__cta--ghost">
              See the work
            </Link>
          </div>

          <HeroPathStrip />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="home-hero__visual">
      <div className="home-hero__visual-frame">
        <img
          src={SITE.heroVisual}
          alt=""
          className="home-hero__visual-img"
          width={1024}
          height={576}
          decoding="async"
        />
        <Link to="/" hash="transformations" className="home-hero__visual-kicker">
          <span className="home-hero__visual-kicker-label">Latest work</span>
          <span className="home-hero__visual-kicker-proof">
            Salt Atlas: 45 partners, six figures in booking enquiries
          </span>
        </Link>
      </div>
    </div>
  );
}

function HeroPathStrip() {
  return (
    <div className="home-hero__path" role="list">
      {HERO_PATH.map(({ title, body, Icon }) => (
        <div key={title} className="home-hero__path-item" role="listitem">
          <Icon className="home-hero__path-icon" strokeWidth={2} aria-hidden />
          <p className="home-hero__path-title">{title}</p>
          <p className="home-hero__path-body">{body}</p>
        </div>
      ))}
    </div>
  );
}