/**
 * Editorial section header: hairline rule + eyebrow (with optional right-side
 * meta) followed by the oversized display title. Both parts reveal on scroll.
 */
export function SectionHeader({ eyebrow, right, title }) {
  return (
    <>
      <div className="reveal mb-[clamp(20px,3vw,32px)] flex justify-between gap-4 border-t border-text pt-[18px] font-mono text-[12.5px] tracking-[0.08em] text-muted uppercase">
        <span>{eyebrow}</span>
        {right ? <span>{right}</span> : null}
      </div>
      <h2 className="reveal m-0 mb-[clamp(32px,6vw,72px)] max-w-[16ch] font-display text-[clamp(34px,5.6vw,76px)] leading-none tracking-[-0.02em] [overflow-wrap:normal]">
        {title}
      </h2>
    </>
  );
}
