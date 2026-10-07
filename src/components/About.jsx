import { DATA } from "../data/content";
import { SectionHeader } from "./SectionHeader";
import { pad } from "../utils";

export function About() {
  const a = DATA.about;
  const img = a.avatar.image;

  return (
    <section id="about" className="pt-[clamp(56px,9vw,120px)]">
      <div className="wrap">
        <SectionHeader eyebrow={DATA.aboutEyebrow} title={DATA.aboutTitle} />

        <div className="grid items-start gap-x-[72px] gap-y-10 min-[961px]:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
          <div className="reveal">
            {img.src ? (
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-square max-w-[180px] w-full rounded-[50%] border border-accent bg-surface-2 object-cover font-display italic text-accent-text min-[961px]:aspect-auto min-[961px]:max-w-none"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex aspect-square max-w-[180px] w-full items-center justify-center rounded-[50%] border border-accent bg-surface-2 font-display text-[clamp(64px,9vw,110px)] italic text-accent-text min-[961px]:aspect-auto min-[961px]:max-w-none"
              >
                {a.avatar.text || "S"}
              </div>
            )}
          </div>

          <div className="reveal min-w-0">
            <p
              className="m-0 mb-7 max-w-[62ch] font-display text-[clamp(26px,3.6vw,48px)] leading-[1.18] tracking-[-0.01em] text-text [&_strong]:font-normal [&_strong]:italic [&_strong]:text-accent-text"
              dangerouslySetInnerHTML={{ __html: a.lead }}
            />
            {a.paragraphs.map((p, i) => (
              <p key={i} className="m-0 mb-7 max-w-[62ch] text-muted">
                {p}
              </p>
            ))}
            <div className="mt-10 grid grid-cols-1 gap-7 min-[961px]:grid-cols-3">
              {a.principles.map((pr, i) => (
                <div key={pr.title} className="border-t border-line pt-4">
                  <span className="mb-[10px] block font-mono text-[12px] text-accent-text">
                    {pad(i + 1)}
                  </span>
                  <b className="mb-1.5 block font-medium">{pr.title}</b>
                  <p className="m-0 max-w-[62ch] text-[15px] text-muted">{pr.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
