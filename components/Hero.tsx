import { profile } from "@/lib/profile";
import { Icon } from "./ui";
import AskButton from "./AskButton";

function CodeCard() {
  const k = "text-accent-soft";
  const s = "text-mint";
  const c = "text-dim";
  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-accent/40 via-white/5 to-mint/30 opacity-70 blur-[1px]" aria-hidden />
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/90 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-dim">developer.dart</span>
        </div>
        <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.75] text-ink/90 sm:text-[13.5px]">
          <code>
            <span className={k}>final</span> ribesh = <span className={k}>Developer</span>(
            {"\n"}  role: <span className={s}>&apos;App &amp; Web Developer&apos;</span>,
            {"\n"}  company: <span className={s}>&apos;Zum Private Ltd&apos;</span>,
            {"\n"}  mobile: [<span className={s}>&apos;Flutter&apos;</span>, <span className={s}>&apos;Dart&apos;</span>, <span className={s}>&apos;BLoC&apos;</span>],
            {"\n"}  web: [<span className={s}>&apos;Next.js&apos;</span>, <span className={s}>&apos;React&apos;</span>, <span className={s}>&apos;TypeScript&apos;</span>],
            {"\n"}  based: <span className={s}>&apos;Kathmandu, NP&apos;</span>,
            {"\n"}  openToWork: <span className={k}>true</span>,
            {"\n"});
            {"\n"}
            {"\n"}<span className={c}>{"// ships features, reviews PRs, keeps learning"}</span>
            {"\n"}ribesh.<span className="text-[#8ab4ff]">build</span>(<span className={s}>&apos;your next product&apos;</span>);<span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="animate-glow absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]" aria-hidden />
      <div className="animate-glow absolute -right-40 top-40 -z-10 h-[420px] w-[420px] rounded-full bg-mint/10 blur-[120px] [animation-delay:-6s]" aria-hidden />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="min-w-0">
          <div className="rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3.5 py-1.5 text-xs text-mint">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              Open to Flutter &amp; Frontend roles
            </span>
          </div>

          <div className="rise" style={{ animationDelay: "80ms" }}>
            <h1 className="mt-6 font-display text-[3.4rem] leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-[5.6rem]">
              Ribesh <span className="italic text-accent">Pokharel</span>
            </h1>
          </div>

          <div className="rise" style={{ animationDelay: "160ms" }}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.tagline}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-dim">
              <Icon.Pin width={16} height={16} /> {profile.location} · {profile.role} at Zum
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "240ms" }}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
                View projects
                <Icon.Arrow width={16} height={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <AskButton />
              <div className="ml-1 flex items-center gap-1">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-ink">
                  <Icon.Github />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-ink">
                  <Icon.Linkedin />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-ink">
                  <Icon.Mail />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rise min-w-0" style={{ animationDelay: "200ms" }}>
          <CodeCard />
        </div>
      </div>
    </section>
  );
}
