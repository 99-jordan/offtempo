/** Latest calendar day to assign when publishing research drafts (UK site "today"). */
export const PERSPECTIVE_PUBLISH_TODAY = "2026-11-16";

/** Calendar date from ISO `YYYY-MM-DD` in local time (avoids US UTC shift). */
export function parsePerspectiveDate(iso: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (m) {
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  return new Date(iso);
}

const UK_NUMERIC = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

/** UK numeric date, e.g. 16/11/2026 */
export function formatPerspectiveDate(iso: string | null): string {
  if (!iso) return "—";
  return UK_NUMERIC.format(parsePerspectiveDate(iso));
}

export function formatPerspectiveListDate(iso: string | null): string {
  return formatPerspectiveDate(iso);
}

export function formatPerspectiveLongDate(iso: string | null): string | null {
  if (!iso) return null;
  return formatPerspectiveDate(iso);
}

export function perspectiveDateToTime(iso: string): number {
  return parsePerspectiveDate(iso).getTime();
}

/** Never show a published date after `PERSPECTIVE_PUBLISH_TODAY` (draft imports often assume a rollout queue). */
export function clampPerspectivePublishDate(iso: string): string {
  const t = perspectiveDateToTime(iso);
  const cap = perspectiveDateToTime(PERSPECTIVE_PUBLISH_TODAY);
  return t > cap ? PERSPECTIVE_PUBLISH_TODAY : iso;
}