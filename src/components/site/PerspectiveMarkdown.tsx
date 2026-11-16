import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;

export function PerspectiveMarkdown({
  markdown,
  layout,
}: {
  markdown: string;
  layout: "ledger" | "spread" | "column";
}) {
  return (
    <div className={`perspective-md perspective-md--${layout}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 className="perspective-md__h2">{children}</h2>,
          p: ({ children }) => <p className="perspective-md__p">{children}</p>,
          strong: ({ children }) => <strong className="perspective-md__strong">{children}</strong>,
          em: ({ children }) => <em className="perspective-md__em">{children}</em>,
          a: ({ href, children }) => (
            <a href={href} className="perspective-md__a" target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="perspective-md__pull">{children}</blockquote>
          ),
          ul: ({ children }) => <ul className="perspective-md__ul">{children}</ul>,
          li: ({ children }) => <li className="perspective-md__li">{children}</li>,
          table: ({ children }) => (
            <div className="perspective-md__table-wrap">
              <table className="perspective-md__table">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="perspective-md__thead">{children}</thead>,
          tbody: ({ children }) => <tbody className="perspective-md__tbody">{children}</tbody>,
          tr: ({ children }) => <tr className="perspective-md__tr">{children}</tr>,
          th: ({ children }) => <th className="perspective-md__th">{children}</th>,
          td: ({ children }) => <td className="perspective-md__td">{children}</td>,
        }}
      >
        {markdown}
      </ReactMarkdown>

      <style>{`
        .perspective-md {
          margin-top: clamp(2.5rem, 6vw, 4rem);
          padding-top: clamp(2rem, 5vw, 3rem);
          border-top: 1px solid rgba(10, 10, 10, 0.1);
        }
        .perspective-md--column {
          max-width: 34rem;
          margin-inline: auto;
        }
        .perspective-md--spread .perspective-md__p:first-of-type,
        .perspective-md--ledger .perspective-md__p:first-of-type {
          font-size: 1.2rem;
          line-height: 1.55;
          font-weight: 500;
          color: rgba(10, 10, 10, 0.78);
          max-width: 44rem;
        }
        .perspective-md__h2 {
          margin: 2.35rem 0 0.85rem;
          font-family: var(--font-display);
          font-size: clamp(1.2rem, 2.5vw, 1.45rem);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.15;
        }
        .perspective-md__h2:first-child {
          margin-top: 0;
        }
        .perspective-md__p {
          margin: 0.9rem 0 0;
          font-size: 1.0625rem;
          line-height: 1.68;
          color: rgba(10, 10, 10, 0.62);
          max-width: 40rem;
        }
        .perspective-md--spread .perspective-md__p,
        .perspective-md--ledger .perspective-md__p {
          max-width: 38rem;
        }
        .perspective-md__strong {
          font-weight: 650;
          color: rgba(10, 10, 10, 0.88);
        }
        .perspective-md__em {
          font-style: italic;
        }
        .perspective-md__pull {
          margin: 2rem 0;
          padding: 0 0 0 1.25rem;
          border-left: 3px solid ${BLUE};
          font-family: var(--font-display);
          font-size: clamp(1.15rem, 2.2vw, 1.5rem);
          font-weight: 550;
          line-height: 1.28;
          letter-spacing: -0.025em;
          color: rgba(10, 10, 10, 0.82);
        }
        .perspective-md__pull .perspective-md__p {
          margin: 0;
          font-size: inherit;
          line-height: inherit;
          color: inherit;
          max-width: none;
        }
        .perspective-md__ul {
          margin: 1rem 0 0;
          padding-left: 1.15rem;
          max-width: 38rem;
        }
        .perspective-md__li {
          margin-top: 0.35rem;
          font-size: 1.0625rem;
          line-height: 1.6;
          color: rgba(10, 10, 10, 0.62);
        }
        .perspective-md__a {
          color: ${BLUE};
          text-decoration: underline;
          text-decoration-color: rgba(22, 70, 224, 0.35);
          text-underline-offset: 0.12em;
        }
        .perspective-md__a:hover {
          text-decoration-color: ${BLUE};
        }
        .perspective-md__table-wrap {
          margin: 1.15rem 0 0.25rem;
          max-width: 46rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .perspective-md--column .perspective-md__table-wrap {
          max-width: 34rem;
        }
        .perspective-md__table {
          width: 100%;
          border-collapse: collapse;
          border-spacing: 0;
          font-size: 0.9375rem;
          line-height: 1.48;
        }
        .perspective-md__thead .perspective-md__tr {
          border-bottom: 1px solid rgba(10, 10, 10, 0.14);
        }
        .perspective-md__th {
          padding: 0 0.75rem 0.55rem 0;
          text-align: left;
          vertical-align: bottom;
          font-size: 0.75rem;
          font-weight: 650;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.42);
        }
        .perspective-md__th:last-child {
          padding-right: 0;
        }
        .perspective-md__td {
          padding: 0.7rem 0.75rem 0.7rem 0;
          text-align: left;
          vertical-align: top;
          color: rgba(10, 10, 10, 0.62);
          border-bottom: 1px solid rgba(10, 10, 10, 0.07);
        }
        .perspective-md__td:last-child {
          padding-right: 0;
        }
        .perspective-md__tbody .perspective-md__tr:last-child .perspective-md__td {
          border-bottom: none;
          padding-bottom: 0;
        }
        .perspective-md__table:has(.perspective-md__th:nth-child(2):last-child) .perspective-md__td:first-child,
        .perspective-md__table:has(.perspective-md__th:nth-child(2):last-child) .perspective-md__th:first-child {
          width: 36%;
          min-width: 9.5rem;
        }
        .perspective-md__td:first-child,
        .perspective-md__th:first-child {
          padding-right: 1.1rem;
          font-weight: 600;
          color: rgba(10, 10, 10, 0.82);
        }
        .perspective-md__table:has(.perspective-md__th:nth-child(3)) .perspective-md__td:first-child,
        .perspective-md__table:has(.perspective-md__th:nth-child(3)) .perspective-md__th:first-child {
          width: auto;
          min-width: 6.5rem;
        }
        .perspective-md__thead .perspective-md__th:first-child {
          font-weight: 650;
          color: rgba(10, 10, 10, 0.42);
        }
        .perspective-md__td .perspective-md__strong {
          font-weight: 650;
          color: rgba(10, 10, 10, 0.82);
        }
        @media (min-width: 640px) {
          .perspective-md__table {
            font-size: 0.96875rem;
            line-height: 1.52;
          }
          .perspective-md__td {
            padding-top: 0.78rem;
            padding-bottom: 0.78rem;
          }
        }
      `}</style>
    </div>
  );
}
