import { DATA } from "../data/content";
import { SectionHeader } from "./SectionHeader";
import { pad, linkProps } from "../utils";

export function Work() {
  const projects = DATA.projects;

  return (
    <section id="work" className="pt-[clamp(56px,9vw,120px)]">
      <div className="wrap">
        <SectionHeader
          eyebrow={DATA.projectsEyebrow}
          right={`${pad(projects.length)} projects`}
          title={DATA.projectsTitle}
        />

        <div>
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="work-row group grid gap-x-10 gap-y-6 border-t border-line py-[clamp(28px,5vw,52px)] transition-colors last:border-b min-[481px]:grid-cols-[48px_minmax(0,1fr)] min-[961px]:grid-cols-[72px_minmax(0,1.5fr)_minmax(0,1fr)] reveal"
            >
              <div className="font-mono text-[13px] text-muted min-[481px]:pt-[0.8em]">
                {pad(i + 1)}
              </div>

              <div className="min-w-0">
                <h3 className="m-0 mb-2 font-display text-[clamp(34px,5.4vw,76px)] font-normal leading-none tracking-[-0.02em] [overflow-wrap:normal] transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-accent-text">
                  {p.title}
                </h3>
                <span className="mb-5 block font-mono text-[12.5px] text-muted">
                  {p.former || ""}
                </span>
                <p className="m-0 mb-[22px] max-w-[58ch] text-muted">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-text [@media(max-width:360px)]:text-[11.5px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-[22px] min-[481px]:col-start-2 min-[961px]:col-start-3 min-[961px]:pt-[0.6em]">
                <div>
                  {(p.stats || []).map((s) => (
                    <div
                      key={s.label}
                      className="flex justify-between gap-4 border-b border-dashed border-line py-[9px] font-mono text-[12.5px] text-muted [@media(max-width:360px)]:flex-col [@media(max-width:360px)]:gap-0.5 [@media(max-width:360px)]:text-[11.5px]"
                    >
                      <b className="font-medium text-text">{s.value}</b>
                      <span className="text-right [@media(max-width:360px)]:text-left">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-[22px] gap-y-[10px]">
                  {(p.links || []).length ? (
                    p.links.map((l) => (
                      <a
                        key={l.href}
                        {...linkProps(l.href)}
                        className="border-b border-accent pb-0.5 font-mono text-[13px] text-text no-underline transition-colors hover:text-accent-text"
                      >
                        {l.label}
                      </a>
                    ))
                  ) : (
                    <span className="border-b border-dashed border-line font-mono text-[13px] text-muted">
                      {p.note || "No public link yet"}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
