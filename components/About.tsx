import { profile, volunteer } from "@/lib/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 xl:grid-cols-[1.5fr_1fr] xl:gap-14">
        <Reveal>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {profile.stats.map((s) => (
              <div key={s.label} className="py-4">
                <dt className="text-sm text-dim">{s.label}</dt>
                <dd className="mt-0.5 font-display text-2xl text-ink">{s.value}</dd>
              </div>
            ))}
            <div className="py-4">
              <dt className="text-sm text-dim">Volunteering</dt>
              <dd className="mt-1 text-[15px] text-ink">
                {volunteer.org}, {volunteer.period}
              </dd>
              <dd className="mt-1 text-sm text-muted">{volunteer.text}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
