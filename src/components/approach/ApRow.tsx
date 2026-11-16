import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ApRowProps = {
  id: string;
  tone: "dark" | "light";
  layout: "r1" | "r2" | "r3" | "r4" | "r5" | "r6";
  num: string;
  label: string;
  title: string;
  body: ReactNode;
  link?: { href: string; text: string };
  children: ReactNode;
};

/** One editorial chapter row: lead column (number, title, copy) + diagram columns. */
export function ApRow({ id, tone, layout, num, label, title, body, link, children }: ApRowProps) {
  return (
    <section
      id={id}
      className={`ap-row ap-row--${tone} ap-row--${layout}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="ap-row__inner">
        <div className="ap-col ap-col--lead">
          <div className="ap-row__head">
            <span className="ap-row__num" aria-hidden>
              {num}
            </span>
            <p className="ap-row__label">{label}</p>
          </div>
          <h2 id={`${id}-title`} className="ap-row__title">
            {title}
          </h2>
          <div className="ap-row__body">{body}</div>
          {link ? (
            <a href={link.href} className="ap-link">
              {link.text}
              <ArrowRight aria-hidden className="ap-link__icon" />
            </a>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
