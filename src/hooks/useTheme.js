import { useCallback, useEffect, useState } from "react";

const THEME_COLORS = { light: "#f6f7f9", dark: "#0b0f14" };

function readTheme() {
  try {
    return document.documentElement.getAttribute("data-theme") || "light";
  } catch {
    return "light";
  }
}

/**
 * Light/dark theme with localStorage persistence and OS-preference sync.
 * The initial value is set before first paint by the inline script in index.html.
 */
export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  const applyTheme = useCallback((t, persist) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", t);
    setTheme(t);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[t]);

    if (persist) {
      try {
        localStorage.setItem("theme", t);
      } catch {
        /* storage unavailable */
      }
    }
  }, []);

  // Sync meta theme-color + aria state on mount (initial paint script sets data-theme)
  useEffect(() => {
    applyTheme(readTheme(), false);
  }, [applyTheme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        /* storage unavailable */
      }
      applyTheme(e.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [applyTheme]);

  const toggleTheme = useCallback(() => {
    applyTheme(
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark",
      true,
    );
  }, [applyTheme]);

  return { theme, toggleTheme };
}
