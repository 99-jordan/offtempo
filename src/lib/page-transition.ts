import type { AnyRouter } from "@tanstack/react-router";

type ViewTransition = Extract<
  NonNullable<AnyRouter["options"]["defaultViewTransition"]>,
  { types: unknown }
>;

/** Menu order, left to right. Pages move the same way the menu highlight does. */
const TABS = [/^\/$/, /^\/angles/, /^\/perspectives/];

const tabIndex = (pathname: string) => TABS.findIndex((tab) => tab.test(pathname));

/**
 * How one page gives way to the next (styles: "Page to page" in styles.css).
 * Between menu tabs the page slides a little in the direction of the new tab;
 * anywhere else it just settles in. Jumps inside a page are left alone, except
 * "Work", which is a tab that happens to live on the homepage.
 */
export const pageTransition: ViewTransition = {
  types: ({ fromLocation, toLocation, pathChanged, hashChanged }) => {
    if (!fromLocation) return false;
    if (!pathChanged) return hashChanged && toLocation.pathname === "/" ? ["page"] : false;
    const from = tabIndex(fromLocation.pathname);
    const to = tabIndex(toLocation.pathname);
    if (from === -1 || to === -1 || from === to) return ["page"];
    return [to > from ? "tab-forward" : "tab-back"];
  },
};

/**
 * While a page is changing, the browser shows pictures of it and swallows clicks.
 * A click then ends the change early and lands on whatever is under the pointer.
 */
export function letClicksThrough() {
  const root = document.documentElement;
  const onClick = (e: MouseEvent) => {
    if (!e.isTrusted || e.target !== root) return;
    const running = (document as { activeViewTransition?: { skipTransition(): void } | null })
      .activeViewTransition;
    if (!running) return;
    running.skipTransition();
    requestAnimationFrame(() => {
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      hit?.closest<HTMLElement>("a, button")?.click();
    });
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
