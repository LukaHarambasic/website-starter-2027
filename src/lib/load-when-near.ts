/**
 * Loads a component's JavaScript only when it is about to be needed: when one
 * of the elements comes within `margin` of the viewport, or when someone
 * points at, focuses or touches it, whichever happens first. Pages with no
 * matching element load nothing. Keeps the main thread free for fast pages.
 */
export function loadWhenNear(selector: string, load: () => Promise<unknown>, margin = "400px"): void {
  const elements = [...document.querySelectorAll<HTMLElement>(selector)];
  if (elements.length === 0) return;

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    observer?.disconnect();
    void load();
  };

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) start();
          },
          { rootMargin: margin },
        )
      : undefined;

  for (const element of elements) {
    observer?.observe(element);
    for (const type of ["pointerenter", "focusin", "touchstart"]) {
      element.addEventListener(type, start, { once: true, passive: true });
    }
  }
  if (!observer) start();
}
