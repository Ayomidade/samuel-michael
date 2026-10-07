import { useEffect, useState } from "react";

/**
 * Scroll-spy: tracks which section is in the middle band of the viewport
 * and returns its id so Nav can set aria-current on the matching link.
 */
export function useScrollSpy(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => spy.disconnect();
  }, [ids]);

  return active;
}
