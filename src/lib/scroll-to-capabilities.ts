import { resolveAngleSlug, type AngleSlug } from "@/data/angles";
import { publishScrollBrandProgress } from "@/lib/scroll-progress";

const PILLARS = new Set<AngleSlug>(["understand", "demand", "revenue", "discovery"]);

export function isPillarHash(hash: string | undefined): boolean {
  if (!hash || hash.includes("/")) return false; // "#/angles" is a page address in the preview
  const slug = resolveAngleSlug(hash);
  return PILLARS.has(slug);
}

/** Align the pillar studio (pic2) under the fixed header — not lower sections. */
export function scrollToCapabilities(headerOffsetPx = 88) {
  const target = document.getElementById("capabilities");
  if (!target) return;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffsetPx);
  window.scrollTo({ top, left: 0, behavior: "auto" });
  publishScrollBrandProgress(top);
}