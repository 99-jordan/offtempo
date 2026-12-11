import { Link } from "@tanstack/react-router";
import { ArrowRight, Layers, Search, TrendingUp } from "lucide-react";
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

function HeroHeadline({ tagline }: { tagline: string }) {
  const split = tagline.indexOf(". ");
  const line1 = split === -1 ? tagline : tagline.slice(0, split + 1);
  const line2 = split === -1 ? null : tagline.slice(split + 2);

  return (
    <h1 className="home-hero__title">
      <span className="home-hero__title-line">{line1}</span>
      {line2 ? <span className="home-hero__title-line">{line2}</span> : null}
    </h1>
  );
}

export function HomeHero() {
  return (
    <section className="home-hero" style={{ backgroundColor: OT.cream, color: OT.ink }}>
      <div className="home-hero__shell">
        <HeroVisual />

        <div className="home-hero__copy">
          <div className="home-hero__brand">
            <img
              src={SITE.logoEcho}
              alt={SITE.name}
              className="home-hero__wordmark"
              width={1024}
              height={341}
              fetchPriority="high"
            />
            <p className="home-hero__category">{SITE.category}</p>
          </div>

          <HeroHeadline tagline={SITE.tagline} />

          <p className="home-hero__lede">{HERO_LEDE}</p>

          <div className="home-hero__ctas">
            <a href={SITE.bookingLink} className="home-hero__cta home-hero__cta--primary">
              Book a free call
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <Link to="/approach" className="home-hero__cta home-hero__cta--ghost">
              How we work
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
        <p className="home-hero__visual-kicker">Find / Connect / Build</p>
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