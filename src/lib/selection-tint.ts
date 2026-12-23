/**
 * Selected text is tinted by how far down the page it sits: electric blue at the
 * top, blood red at the bottom. `::selection` can't hold a gradient, so each piece
 * of text gets its own step of it, and only once it is actually selected.
 */
const TINT = "--ot-selection";

function tint(els: Iterable<HTMLElement>) {
  const room = document.documentElement.scrollHeight;
  // Measure everything first, then colour, so a select-all stays one layout pass
  const steps = Array.from(els, (el) => {
    const { top, height } = el.getBoundingClientRect();
    const depth = Math.min(1, Math.max(0, (top + height / 2 + window.scrollY) / room));
    return [el, `${(depth * 100).toFixed(1)}%`] as const;
  });
  for (const [el, depth] of steps) {
    el.style.setProperty(
      TINT,
      `color-mix(in oklch, var(--ot-selection-end) ${depth}, var(--ot-selection-start))`,
    );
  }
}

function tintSelection() {
  const field = document.activeElement;
  if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) tint([field]);

  const selection = document.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return;
  const range = selection.getRangeAt(0);
  const root = range.commonAncestorContainer;
  if (root.nodeType === Node.TEXT_NODE) {
    if (root.parentElement) tint([root.parentElement]);
    return;
  }

  const parents = new Set<HTMLElement>();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (parent && node.nodeValue?.trim() && range.intersectsNode(node)) parents.add(parent);
  }
  tint(parents);
}

export function watchSelectionTint() {
  document.addEventListener("selectionchange", tintSelection);
  return () => document.removeEventListener("selectionchange", tintSelection);
}
