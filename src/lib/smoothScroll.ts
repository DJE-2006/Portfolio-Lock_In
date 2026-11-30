import type Lenis from "lenis";

/** Space left above a section when scrolling to it, so the fixed nav doesn't cover the heading. */
export const NAV_OFFSET = -84;

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

/**
 * Smoothly scroll to an element, a CSS selector, or an absolute scroll position (px).
 * Uses Lenis when it's running; falls back to native scrolling (e.g. reduced-motion users).
 */
export function scrollToTarget(target: HTMLElement | string | number, offset?: number): void {
  const isNumber = typeof target === "number";
  const off = offset ?? (isNumber ? 0 : NAV_OFFSET);

  if (lenis) {
    lenis.scrollTo(target, { offset: off });
    return;
  }

  let top: number;
  if (isNumber) {
    top = target + off;
  } else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY + off;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
