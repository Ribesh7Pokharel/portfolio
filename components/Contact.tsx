import { profile } from "@/lib/profile";
import { Icon } from "./ui";
import Reveal from "./Reveal";
import AskButton from "./AskButton";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Icon.Mail },
    { label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github, icon: Icon.Github },
    { label: "LinkedIn", value: "Connect with me", href: profile.linkedin, icon: Icon.Linkedin },
    { label: "Resume", value: "Download PDF", href: profile.resume, icon: Icon.Download },
  ];

  return (
    <section id="contact" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-[100px]" aria-hidden />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-mint/10 blur-[100px]" aria-hidden />

          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">06 · Contact</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-ink sm:text-6xl">
              Let&apos;s build something <span className="italic text-accent-soft">together.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted">
              I&apos;m open to {profile.openTo.join(", ").replace(/, ([^,]*)$/, " and $1")} roles. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
                <Icon.Mail width={16} height={16} /> Say hello
              </a>
              <AskButton label="Ask the assistant" question="Is Ribesh open to new roles?" />
            </div>

            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {links.map(({ label, value, href, icon: I }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-bg/40 p-4 transition-colors hover:border-accent/40"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-ink transition-colors group-hover:bg-accent group-hover:text-bg">
                      <I />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-dim">{label}</span>
                      <span className="block truncate text-sm text-ink">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
