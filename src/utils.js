export const pad = (n) => String(n).padStart(2, "0");

export const isExternal = (href = "") => /^https?:\/\//i.test(String(href));

/** Spread as props on an <a>: opens external http(s) links in a new tab safely. */
export const linkProps = (href) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
