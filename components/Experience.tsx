import { earlierRoles, experience } from "@/lib/profile";
import { Chip, Section } from "./ui";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="02 · Experience"
      title={<>Where I&apos;ve <span className="italic text-accent-soft">shipped.</span></>}
      intro="Developer roles across mobile and web, plus the operations jobs where I learned to fix real problems with technology."
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((e, i) => (
          <li key={e.company} className="relative">
            <span
              className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 sm:-left-[47px] ${
                e.current ? "border-accent bg-accent shadow-[0_0_0_6px_rgba(255,106,61,0.15)]" : "border-dim bg-bg"
              }`}
              aria-hidden
            />
            <Reveal delay={i * 80}>
              <article className="rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-white/15 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{e.title}</h3>
                    <p className="mt-1 text-muted">
                      {e.company} <span className="text-dim">· {e.location}</span>
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 font-mono text-xs ${e.current ? "bg-accent/15 text-accent-soft" : "bg-white/5 text-muted"}`}>
                    {e.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                {e.tech && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.25em] text-dim">Before tech · Melbourne</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {earlierRoles.map((e) => (
            <article key={e.company} className="rounded-2xl border border-line bg-surface/60 p-5">
              <p className="font-mono text-[11px] text-dim">{e.period}</p>
              <h4 className="mt-2 font-medium text-ink">{e.title}</h4>
              <p className="text-sm text-muted">
                {e.company} · {e.location}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
