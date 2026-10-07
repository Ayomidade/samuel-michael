import { useRef, useState } from "react";
import { DATA } from "../data/content";
import { SectionHeader } from "./SectionHeader";
import { linkProps } from "../utils";

const GHOST =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-transparent px-[26px] py-[14px] font-mono text-[14px] text-text no-underline transition-colors hover:border-accent hover:text-accent-text";

export function Contact() {
  const c = DATA.contact;
  const f = c.form;
  const formRef = useRef(null);
  const [status, setStatus] = useState(null); // null | "sending" | "ok" | "err"

  async function onSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("sending");
    try {
      const body = Object.fromEntries(new FormData(form).entries());
      const res = await fetch(f.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  const sending = status === "sending";
  const statusText = sending
    ? "Sending..."
    : status === "ok"
      ? f.success
      : status === "err"
        ? f.error
        : "";
  const statusClass =
    status === "ok"
      ? "text-ok"
      : status === "err"
        ? "text-danger"
        : "text-text";

  const labelCls =
    "font-mono text-[12px] uppercase tracking-[0.08em] text-muted";
  const fieldCls =
    "w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 font-body text-base leading-[normal] text-text transition-colors focus:border-accent focus:outline-none";
  const sendBtn = `inline-flex items-center justify-center gap-2 self-start rounded-full border border-text bg-text px-[26px] py-[14px] font-mono text-[14px] leading-[normal] text-bg no-underline transition-colors hover:border-accent hover:bg-accent hover:text-on-accent disabled:cursor-not-allowed disabled:opacity-60 w-full min-[481px]:w-auto`;

  return (
    <footer
      id="contact"
      className="pb-[calc(40px+env(safe-area-inset-bottom))] pt-[clamp(56px,9vw,120px)]"
    >
      <div className="wrap">
        <SectionHeader eyebrow={DATA.contactEyebrow} title={DATA.contactTitle} />

        <a
          href={`mailto:${c.email}`}
          className="reveal mb-[clamp(36px,6vw,72px)] inline-block border-b-2 border-accent font-display text-[clamp(26px,6.4vw,92px)] leading-[1.05] tracking-[-0.02em] no-underline transition-colors hover:text-accent-text"
        >
          {c.email}
        </a>

        <div className="grid items-start gap-x-[72px] gap-y-10 min-[961px]:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
          <div className="reveal">
            <ul className="m-0 mb-7 list-none p-0">
              {c.links.map((l) => (
                <li key={l.href} className="mb-[10px]">
                  <a
                    {...linkProps(l.href)}
                    href={l.href}
                    className="border-b border-transparent font-mono text-[15px] text-text no-underline transition-colors hover:border-accent"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <a className={GHOST} href={DATA.resume.href} download>
              Download resume ↓
            </a>
          </div>

          <form
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            className="reveal flex w-full max-w-[560px] flex-col gap-[22px] min-[961px]:max-w-none"
          >
            <div className="flex flex-col gap-1">
              <label className={labelCls} htmlFor="name">
                {f.labels.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={f.placeholders.name}
                className={fieldCls}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelCls} htmlFor="email">
                {f.labels.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={f.placeholders.email}
                className={fieldCls}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelCls} htmlFor="message">
                {f.labels.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder={f.placeholders.message}
                className={`${fieldCls} min-h-[120px] resize-y`}
              />
            </div>

            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value={f.subject} />
            <input
              className="hp"
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button type="submit" disabled={sending} className={sendBtn}>
              {f.submit}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`m-0 min-h-[1.4em] font-mono text-[13px] ${statusClass}`}
            >
              {statusText}
            </p>
          </form>
        </div>

        <div className="mt-[clamp(48px,8vw,96px)] flex flex-col gap-2.5 border-t border-line pt-[18px] font-mono text-[12px] text-muted min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:justify-between">
          <span>{DATA.footer.copyright}</span>
          <a
            href="#top"
            className="no-underline text-muted transition-colors hover:text-accent-text"
          >
            Back to top ↑
          </a>
          <span>{DATA.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
