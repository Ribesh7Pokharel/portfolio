import { skills } from "@/lib/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

const daily = new Set(["Dart", "Flutter", "BLoC", "Next.js", "TypeScript", "React.js", "Tailwind CSS"]);

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The ones in bold are what I use every day.">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((g) => (
          <Reveal key={g.group} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <dt className="text-sm text-dim sm:pt-0.5">{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
                {g.items.map((s) => (
                  <li key={s} className={daily.has(s) ? "font-semibold text-ink" : "text-muted"}>
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
