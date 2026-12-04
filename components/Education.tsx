import { education } from "@/lib/profile";
import { Chip, Section } from "./ui";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-10">
        {education.map((e) => (
          <Reveal key={e.degree} className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
            <p className="pt-1 text-sm text-dim">{e.period}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-ink">{e.degree}</h3>
              <p className="mt-0.5 text-muted">
                {e.school}, {e.location}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.subjects.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
