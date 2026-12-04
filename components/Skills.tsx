import { skills } from "@/lib/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

const highlight = new Set(["Dart", "Flutter", "BLoC", "Next.js", "TypeScript", "React.js", "Tailwind CSS"]);

export default function Skills() {
  return (
    <Section id="skills" eyebrow="03 · Skills" title={<>The <span className="italic text-accent-soft">toolkit.</span></>} intro="Highlighted tools are the ones I use every day.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 60} className={i === 0 ? "lg:col-span-1" : ""}>
            <div className="h-full rounded-3xl border border-line bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-dim">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className={`rounded-xl px-3 py-1.5 text-sm transition-transform hover:-translate-y-0.5 ${
                      highlight.has(s) ? "border border-accent/30 bg-accent/10 text-accent-soft" : "border border-line bg-white/[0.03] text-ink/85"
                    }`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
