import { DATA } from "../data/content";

const BTN =
  "inline-flex items-center justify-center gap-2 rounded-full px-[26px] py-[14px] font-mono text-[14px] no-underline transition-colors w-full min-[481px]:w-auto";
const PRIMARY = "border border-text bg-text text-bg hover:border-accent hover:bg-accent hover:text-on-accent";
const GHOST = "border border-line bg-transparent text-text hover:border-accent hover:text-accent-text";

export function Hero() {
  const h = DATA.hero;
  return (
    <section
      id="hero"
      className="pb-[clamp(40px,6vw,80px)] pt-[clamp(56px,10vw,140px)] [@media(max-height:480px)_and_(orientation:landscape)]:py-8"
    >
      <div className="wrap">
        <div data-hero="1">
          {h.status.show && (
            <span className="mb-[clamp(24px,4vw,40px)] inline-flex items-center gap-2.5 font-mono text-[12.5px] text-muted">
              <span className="dot-pulse relative h-2 w-2 flex-none rounded-full bg-ok" />
              {h.status.text}
            </span>
          )}
          <h1
            className="max-w-[14ch] font-display text-[clamp(46px,9.4vw,136px)] font-normal leading-[0.98] tracking-[-0.025em] [overflow-wrap:normal] [&_em]:italic [&_em]:text-accent-text"
            dangerouslySetInnerHTML={{ __html: h.headline }}
          />
        </div>

        <div data-hero="2" className="mt-[clamp(36px,6vw,72px)] grid items-end gap-x-16 gap-y-8 min-[961px]:grid-cols-2">
          <p className="m-0 max-w-[48ch] text-[clamp(16px,1.5vw,19px)] text-muted">
            {h.sub}
          </p>
          <div className="flex flex-col gap-3 min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:justify-start min-[961px]:justify-end">
            {h.actions.map((a) => (
              <a
                key={a.href}
                href={a.href}
                className={`${BTN} ${a.variant === "primary" ? PRIMARY : GHOST}`}
              >
                {a.label}
              </a>
            ))}
            <a href={DATA.resume.href} download className={`${BTN} ${GHOST}`}>
              {DATA.resume.label} ↓
            </a>
          </div>
        </div>

        <div data-hero="3" className="mt-[clamp(36px,6vw,64px)] flex flex-wrap gap-2 border-t border-line pt-5">
          {h.meta.map((m) => (
            <span
              key={m}
              className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-text [@media(max-width:360px)]:text-[11.5px]"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
