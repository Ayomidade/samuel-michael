import { useEffect, useRef, useState } from "react";
import { DATA } from "../data/content";
import { useTheme } from "../hooks/useTheme";
import { useScrollProgress } from "../hooks/useScrollProgress";

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function Nav({ active }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const barRef = useRef(null);
  useScrollProgress(barRef);

  // Close menu on Escape / when resizing past the mobile breakpoint
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 720) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const linkBase =
    "block border-b border-line py-[15px] font-mono text-[15px] text-muted no-underline transition-colors hover:text-text min-[721px]:border-accent min-[721px]:pt-0 min-[721px]:pb-[2px] min-[721px]:text-[13px]";
  const linkActive =
    "text-accent-text min-[721px]:text-text min-[721px]:underline min-[721px]:decoration-accent min-[721px]:decoration-2 min-[721px]:underline-offset-8";
  const iconBtn =
    "inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-line bg-transparent p-0 text-text transition-colors hover:border-accent hover:text-accent-text";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-nav-bg pt-[env(safe-area-inset-top)] backdrop-blur-[10px] transition-colors duration-[250ms]">
      <div className="wrap flex min-h-[68px] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 text-[15px] font-medium no-underline"
        >
          <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full border border-accent bg-surface-2 font-mono text-[12px] font-medium text-accent-text">
            {DATA.nav.badge}
          </span>
          <span className="truncate">{DATA.nav.name}</span>
        </a>

        <div className="flex items-center gap-2.5 min-[721px]:gap-[22px]">
          <nav
            id="nav-links"
            aria-label="Primary"
            onClick={(e) => {
              if (e.target.tagName === "A") setMenuOpen(false);
            }}
            className={[
              "absolute left-0 right-0 top-full flex flex-col items-stretch overflow-hidden border-b border-line bg-bg transition-[max-height,visibility] duration-[250ms] ease-out",
              "max-h-0 invisible pb-4 pl-[max(var(--gutter),env(safe-area-inset-left))] pr-[max(var(--gutter),env(safe-area-inset-left))] pt-2",
              menuOpen ? "max-h-[460px] visible" : "",
              "min-[721px]:static min-[721px]:visible min-[721px]:max-h-none min-[721px]:flex-row min-[721px]:items-center min-[721px]:gap-[26px] min-[721px]:overflow-visible min-[721px]:border-b-0 min-[721px]:bg-transparent min-[721px]:p-0 min-[721px]:transition-none",
            ].join(" ")}
          >
            {DATA.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={String(active === l.href.slice(1))}
                className={`${linkBase} ${active === l.href.slice(1) ? linkActive : ""}`}
              >
                {l.label}
              </a>
            ))}
            <a
              className={`${linkBase} min-[721px]:hidden`}
              href={DATA.resume.href}
              download
            >
              {DATA.resume.label} ↓
            </a>
          </nav>

          <a
            className="hidden whitespace-nowrap rounded-full border border-text px-[18px] py-[9px] font-mono text-[13px] text-text no-underline transition-colors hover:border-accent hover:bg-accent hover:text-on-accent min-[721px]:block"
            href={DATA.resume.href}
            download
          >
            {DATA.resume.label} ↓
          </a>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className={iconBtn}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            id="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            className={`${iconBtn} gap-[5px] flex-col min-[721px]:hidden`}
          >
            <span
              className={`block h-[2px] w-[17px] bg-current transition-transform duration-200 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-[17px] bg-current transition-transform duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-[2px] w-[17px] bg-current transition-transform duration-200 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        ref={barRef}
        id="progress"
        aria-hidden="true"
        className="absolute -bottom-px left-0 h-[2px] w-full origin-left bg-accent"
      />
    </header>
  );
}
