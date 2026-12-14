"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const easing = "cubic-bezier(.2, .75, .3, 1)";
const pressTarget = "a[href]:not(.skip-link), button:not(:disabled)";

export function PortfolioMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof Element.prototype.animate !== "function") return;

    const running = new Set<Animation>();
    const presses = new WeakMap<Element, Animation>();
    let observer: IntersectionObserver | undefined;

    function play(element: Element, frames: Keyframe[], duration: number, delay = 0) {
      const animation = element.animate(frames, { duration, delay, easing });
      running.add(animation);
      void animation.finished.then(
        () => running.delete(animation),
        () => running.delete(animation),
      );
      return animation;
    }

    function reveal(element: Element, delay = 0) {
      play(element, [
        { opacity: 0.62, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], 440, delay);
    }

    function startReveals() {
      if (preference.matches) return;
      const intro = document.querySelector("[data-page-intro]");
      if (intro && intro.getBoundingClientRect().bottom > 0) reveal(intro);
      if (typeof IntersectionObserver !== "function") return;

      observer = new IntersectionObserver((entries) => {
        let delay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer?.unobserve(entry.target);
          reveal(entry.target, delay);
          delay = Math.min(delay + 32, 96);
        }
      }, { rootMargin: "0px 0px -24px 0px" });

      document.querySelectorAll("[data-reveal]").forEach((element) => observer?.observe(element));
    }

    function stopReveals() {
      observer?.disconnect();
      running.forEach((animation) => animation.cancel());
      running.clear();
    }

    function press(event: PointerEvent | KeyboardEvent) {
      if (preference.matches || !(event.target instanceof Element)) return;
      const control = event.target.closest(pressTarget);
      if (!control) return;
      if (event instanceof PointerEvent && event.button !== 0) return;
      if (event instanceof KeyboardEvent && (
        event.repeat || (event.key !== "Enter" && (event.key !== " " || !(control instanceof HTMLButtonElement)))
      )) return;

      presses.get(control)?.cancel();
      presses.set(control, play(control, [
        { scale: "1" },
        { scale: ".97", offset: .32 },
        { scale: "1" },
      ], 210));
    }

    function updatePreference() {
      if (preference.matches) stopReveals();
    }

    startReveals();
    document.addEventListener("pointerdown", press);
    document.addEventListener("keydown", press);
    preference.addEventListener("change", updatePreference);

    return () => {
      stopReveals();
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("keydown", press);
      preference.removeEventListener("change", updatePreference);
    };
  }, [pathname]);

  return null;
}
