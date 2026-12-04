import { profile, volunteer } from "@/lib/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" eyebrow="01 · About" title={<>Mobile and web, <span className="italic text-accent-soft">built to be used.</span></>}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-3">
            {profile.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/30">
                <p className="font-display text-3xl text-ink">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-line bg-gradient-to-br from-accent/10 to-transparent p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Volunteer</p>
              <p className="mt-2 text-sm text-ink">
                {volunteer.org} <span className="text-dim">· {volunteer.period}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{volunteer.text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
