// Shares the page's Lenis instance so any component can drive a smooth scroll.
import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

// Slow start, long glide, soft landing.
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;

/** Glide back to the top. Longer trips take a little longer, never more than 2.2 s. */
export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const duration = Math.min(2.2, 0.9 + window.scrollY / 6000);
  if (instance) {
    instance.scrollTo(0, { duration, easing: easeInOutQuart });
    return;
  }
  // No Lenis (e.g. before it starts): animate the native scroll ourselves.
  const from = window.scrollY;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / (duration * 1000));
    window.scrollTo(0, from * (1 - easeInOutQuart(t)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
