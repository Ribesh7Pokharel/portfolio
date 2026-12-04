import { earlierRoles, experience } from "@/lib/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Developer roles across mobile and web, plus the operations jobs where I learned to fix real problems with technology."
    >
      <ol className="space-y-12">
        {experience.map((e) => (
          <li key={e.company}>
            <Reveal className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
              <p className="pt-1 text-sm text-dim">
                {e.period}
                {e.current && <span className="mt-1 block text-clay">Current role</span>}
              </p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">{e.title}</h3>
                <p className="mt-0.5 text-muted">
                  {e.company}, {e.location}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted marker:text-dim">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {e.tech && <p className="mt-4 text-sm text-dim">{e.tech.join(" · ")}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <h3 className="mt-16 text-base font-semibold text-ink">Before tech, in Melbourne</h3>
        <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {earlierRoles.map((e) => (
            <article key={e.company} className="border-t border-line pt-4">
              <p className="text-xs text-dim">{e.period}</p>
              <h4 className="mt-1.5 font-medium text-ink">{e.title}</h4>
              <p className="text-sm text-muted">
                {e.company}, {e.location}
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
