import { useLayoutEffect } from "react";
import { initMotion, motionEnabled } from "../lib/motion";

/**
 * Boots the motion layer once per mount. StrictMode double-invokes effects in
 * development, so teardown has to fully undo initMotion() — including killing
 * the Lenis instance — or two smooth-scroll loops end up fighting each other.
 *
 * useLayoutEffect rather than useEffect: the hero entrance sets its start state
 * (opacity 0) via GSAP, and that has to happen before the browser paints —
 * otherwise the hero flashes fully visible for one frame before animating.
 * The .reveal elements don't have this problem because their hidden state comes
 * from CSS in the stylesheet and is applied on first paint.
 *
 * When motion is disabled this does nothing and useReveal keeps ownership of
 * the CSS transitions.
 */
export function useMotion() {
  useLayoutEffect(() => {
    if (!motionEnabled()) return;
    const teardown = initMotion();
    return () => teardown?.();
  }, []);
}