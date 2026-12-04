import { education } from "@/lib/profile";
import { Chip, Section } from "./ui";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <Section id="education" eyebrow="05 · Education" title={<>Where I <span className="italic text-accent-soft">learned.</span></>}>
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 80}>
            <article className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs text-dim">{e.period}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{e.degree}</h3>
              <p className="mt-1 text-muted">
                {e.school} · {e.location}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.subjects.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
