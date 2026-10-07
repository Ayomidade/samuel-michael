import { useEffect } from "react";
import { motionEnabled } from "../lib/motion";

/**
 * Scroll reveals: elements with class "reveal" fade/slide in when they
 * enter the viewport (IntersectionObserver, threshold 0.12).
 * Reduced-motion users get everything visible immediately.
 * Runs once after mount — all content renders up front.
 *
 * When the motion layer is active it owns these elements instead (ScrollTrigger
 * gives us per-group stagger, which CSS transitions can't do). Standing down
 * here is deliberate: two systems animating the same opacity would fight.
 */
export function useReveal() {
  useEffect(() => {
    if (motionEnabled()) return;

    const reveals = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      reveals.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }

    reveals.forEach((el) => el.classList.add("in"));
  }, []);
}
