export type PerspectiveCategory =
  | "Digital Growth & AI Search"
  | "Sales & Pipeline"
  | "Brand & Positioning"
  | "Marketing Engine"
  | "Presence"
  | "Search & AI"
  | "Proof"
  | "Strategy"
  | "Buyer behaviour"
  | "Performance"
  | "Conversion"
  | "Authority";

export type PerspectiveLayout = "ledger" | "spread" | "column";

export type PerspectiveStatus = "published" | "forthcoming";

export type PerspectiveIndexVariant = "hero" | "rail" | "stack" | "offset";

export type PerspectiveSource = {
  title: string;
  url: string;
  note?: string;
};

export type PerspectiveArticle = {
  slug: string;
  seriesNumber: string;
  category: PerspectiveCategory;
  status: PerspectiveStatus;
  indexVariant: PerspectiveIndexVariant;
  layout: PerspectiveLayout;
  publishedAt: string | null;
  readMinutes: number;
  publishOrder: number;
  title: string;
  titleSecondary?: string;
  standfirst?: string;
  dek: string;
  teaser?: string;
  sources: readonly PerspectiveSource[];
};