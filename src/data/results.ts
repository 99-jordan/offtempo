import type { AngleSlug } from "@/data/angles";
import type { ResultItem } from "@/components/site/ResultsList";

/** Homepage “What we change” — links to /angles */
export const RESULTS: readonly ResultItem[] = [
  {
    title: "A new startup",
    tagline:
      "You have a product but no route to market yet. Proof: Salt Atlas, Solma, Ringa Ring.",
  },
  {
    title: "A new chapter",
    tagline:
      "The brand has traction, but the next version of it isn't clear. Proof: Salt Atlas, PMC, Juepitah, Trouser Project.",
  },
  {
    title: "A new marketplace or partner network",
    tagline:
      "You need partners, supply and first sales, starting from zero. Proof: Salt Atlas, 0 to 45 partners in five weeks.",
  },
] as const satisfies readonly ResultItem[];

export type { AngleSlug };
