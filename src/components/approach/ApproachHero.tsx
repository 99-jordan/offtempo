const INDEX = [
  ["#chapter-paradox", "01", "The paradox"],
  ["#chapter-question", "02", "The question"],
  ["#chapter-choice", "03", "The architecture"],
  ["#chapter-method", "04", "The method"],
  ["#chapter-experiment", "05", "The experiment"],
  ["#chapter-practice", "06", "The practice"],
] as const;

export function ApproachHero() {
  return (
    <header className="ap-hero">
      <div className="ap-hero__inner">
        <div className="ap-hero__copy">
          <p className="ap-row__label">The Approach</p>
          <h1 className="ap-hero__title">A business can be exceptional. And almost invisible.</h1>
          <p className="ap-hero__sub">
            The difference between what exists and what is understood is where our work begins.
          </p>
          <span className="ap-hero__rule" aria-hidden />
        </div>

        <figure className="ap-venn" aria-label="Two overlapping fields: what the business is, and how it is perceived">
          <svg viewBox="0 0 520 360" className="ap-venn__svg" role="presentation">
            <defs>
              <radialGradient id="ap-blue" cx="38%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#4a6dff" />
                <stop offset="60%" stopColor="#1f3bd6" />
                <stop offset="100%" stopColor="#0f1a6e" />
              </radialGradient>
              <radialGradient id="ap-rose" cx="62%" cy="35%" r="75%">
                <stop offset="0%" stopColor="#e0607c" />
                <stop offset="60%" stopColor="#b3395a" />
                <stop offset="100%" stopColor="#5b1534" />
              </radialGradient>
              <clipPath id="ap-clip-blue">
                <circle cx="205" cy="180" r="140" />
              </clipPath>
            </defs>
            <g stroke="rgba(244,240,232,0.1)" strokeWidth="1">
              <line x1="0" y1="180" x2="520" y2="180" />
              <line x1="0" y1="40" x2="520" y2="40" />
              <line x1="0" y1="320" x2="520" y2="320" />
            </g>
            <circle cx="205" cy="180" r="140" fill="url(#ap-blue)" />
            <circle cx="315" cy="180" r="140" fill="url(#ap-rose)" opacity="0.92" />
            <circle
              cx="315"
              cy="180"
              r="140"
              fill="#8a4fd0"
              opacity="0.55"
              clipPath="url(#ap-clip-blue)"
            />
            <line
              x1="260"
              y1="0"
              x2="260"
              y2="360"
              stroke="rgba(244,240,232,0.55)"
              strokeWidth="1"
            />
            <g stroke="rgba(244,240,232,0.55)" strokeWidth="1">
              <line x1="254" y1="180" x2="266" y2="180" />
              <line x1="260" y1="174" x2="260" y2="186" />
            </g>
          </svg>
        </figure>

        <nav className="ap-hero__index" aria-label="Chapters">
          <ol>
            {INDEX.map(([href, num, label], i) => (
              <li key={href}>
                <a href={href} className={i === 0 ? "is-first" : undefined}>
                  <span>{num}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
          <p className="ap-hero__scroll" aria-hidden>
            ↓ Scroll
          </p>
        </nav>
      </div>
    </header>
  );
}
