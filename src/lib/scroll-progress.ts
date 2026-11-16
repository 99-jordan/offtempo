/** Shared scroll brand progress (0–1) for header, hero, and Lenis. */

const listeners = new Set<(progress: number) => void>();

export function scrollBrandProgressFromY(y: number): number {
  return Math.min(1, Math.max(0, (y - 32) / 150));
}

export function publishScrollBrandProgress(y: number): number {
  const progress = scrollBrandProgressFromY(y);
  document.documentElement.style.setProperty("--scroll-brand-progress", progress.toFixed(4));
  listeners.forEach((fn) => fn(progress));
  return progress;
}

export function readScrollBrandProgress(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--scroll-brand-progress");
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

export function subscribeScrollBrandProgress(listener: (progress: number) => void) {
  listeners.add(listener);
  listener(readScrollBrandProgress());
  return () => listeners.delete(listener);
}