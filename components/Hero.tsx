import { profile } from "@/lib/profile";
import { Icon } from "./ui";
import AskButton from "./AskButton";

const now = [
  { k: "Working at", v: "Zum Private Ltd, Kathmandu" },
  { k: "Building", v: "The ZumRides app in Flutter" },
  { k: "Also", v: "The Zum website in Next.js" },
  { k: "Studied", v: "IT at Deakin University, Melbourne" },
  { k: "Open to", v: "Full-time roles and freelance work" },
];

function NowCard() {
  return (
    <aside className="rounded-xl border border-line bg-surface p-6 sm:p-7">
      <p className="text-sm font-medium text-ink">Right now</p>
      <dl className="mt-3 divide-y divide-line text-[15px]">
        {now.map((r) => (
          <div key={r.k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
            <dt className="text-dim">{r.k}</dt>
            <dd className="text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

const social = "text-sm text-muted underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/60";

export default function Hero() {
  return (
    <section id="top" className="pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <p className="rise flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            Open to work: full-time roles and freelance projects
          </p>

          <h1 className="rise mt-6 font-display text-[3.25rem] leading-[1] tracking-[-0.025em] text-ink sm:text-7xl lg:text-[5.5rem]" style={{ animationDelay: "60ms" }}>
            Ribesh Pokharel
          </h1>

          <div className="rise" style={{ animationDelay: "120ms" }}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.tagline}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-dim">
              <Icon.Pin width={16} height={16} /> {profile.location}
            </p>
          </div>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-ink">
              See my work
            </a>
            <AskButton />
          </div>

          <div className="rise mt-7 flex flex-wrap gap-x-6 gap-y-2" style={{ animationDelay: "220ms" }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={social}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={social}>
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className={social}>
              Email
            </a>
            <a href={profile.resume} target="_blank" rel="noopener" className={social}>
              Resume (PDF)
            </a>
          </div>
        </div>

        <div className="rise min-w-0" style={{ animationDelay: "160ms" }}>
          <NowCard />
        </div>
      </div>
    </section>
  );
}
