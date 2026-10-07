import { useEffect } from "react";
import { motionEnabled } from "../lib/motion";

/**
 * rAF-throttled scroll progress bar (scaleX 0 → 1 across the page).
 * Pass a ref to the bar element; its transform is set imperatively.
 *
 * With motion enabled the bar eases toward the scroll position instead of
 * snapping, so it glides along with Lenis's smoothed scroll. With motion off
 * it snaps, matching the original exactly.
 */
export function useScrollProgress(barRef) {
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const smooth = motionEnabled();
    let ticking = false;
    let current = 0;
    let target = 0;
    let raf = null;

    const apply = (v) => {
      bar.style.transform = `scaleX(${v})`;
    };

    const ease = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) <= 0.0004) {
        current = target;
        apply(current);
        raf = null;
        return;
      }
      apply(current);
      raf = requestAnimationFrame(ease);
    };

    const update = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      target = max > 0 ? d.scrollTop / max : 0;

      if (smooth) {
        if (raf === null) raf = requestAnimationFrame(ease);
      } else {
        current = target;
        apply(current);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [barRef]);
}
