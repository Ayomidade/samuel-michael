import { DATA } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function Stack() {
  return (
    <section id="stack" className="pt-[clamp(56px,9vw,120px)]">
      <div className="wrap">
        <SectionHeader
          eyebrow={DATA.stackEyebrow}
          title={DATA.stackTitle}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-10">
          {DATA.stack.map((g) => (
            <div key={g.group} className="reveal">
              <h4 className="m-0 mb-[14px] font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
                {g.group}
              </h4>
              <ul className="m-0 list-none p-0">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="border-t border-line py-2 font-display text-[clamp(22px,2.2vw,28px)] leading-[1.2]"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
