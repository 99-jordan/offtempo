import { SITE } from "@/lib/site-config";

/**
 * Legal identity and contact details used across every legal page.
 *
 * TODO(Jordan): fill these before launch. Any empty value shows on the page as a
 * highlighted [placeholder] so nothing goes live half-filled by accident.
 *
 * - If you trade as a sole trader: set `entityType: "sole-trader"`, put your own
 *   name in `entityName`, leave `companyNumber` empty and give a business address
 *   (Companies Act 2006, Part 41).
 * - If you form a limited company: set `entityType: "company"`, use the exact
 *   registered name (e.g. "OffTempo Ltd"), the company number and the registered
 *   office address shown at Companies House.
 */
export const LEGAL = {
  // Jordan, 21 Dec 2026: sole trader for now; switch to "company" if a Ltd is registered.
  entityType: "sole-trader" as "" | "sole-trader" | "company",
  entityName: "Jordan Yussuf", // e.g. "OffTempo Ltd" or "Jordan Yussuf"
  tradingName: SITE.name,
  companyNumber: "", // Companies House number, companies only
  registeredIn: "England and Wales",
  address: "", // registered office (company) or business address (sole trader)
  email: SITE.contactEmail, // falls back to SITE.contactEmail
  privacyEmail: "", // optional separate address for data requests, else `email`
  icoNumber: "", // ICO data protection fee registration number
  vatNumber: "", // leave empty if not VAT registered
  dataHostRegion: "", // Supabase project region, e.g. "London (eu-west-2)"
  lastUpdated: "18 December 2026",
  governingLaw: "England and Wales",
} as const;

export type LegalKey = keyof typeof LEGAL;

export const LEGAL_PLACEHOLDERS: Partial<Record<LegalKey, string>> = {
  entityName: "Legal entity name",
  companyNumber: "Company number",
  address: "Business or registered office address",
  email: "Contact email",
  privacyEmail: "Privacy email",
  icoNumber: "ICO registration number",
  vatNumber: "VAT number",
  dataHostRegion: "Database hosting region",
};

export const LEGAL_DOCS = [
  { href: "/legal", label: "Legal overview" },
  { href: "/legal/website-terms", label: "Website terms of use" },
  { href: "/legal/privacy", label: "Privacy notice" },
  { href: "/legal/cookies", label: "Cookie policy" },
  { href: "/legal/terms-of-business", label: "Terms of business" },
  { href: "/legal/revenue-share", label: "Revenue share terms" },
] as const;
