import { profile } from "@/lib/profile";
import { Chip, Icon, Section } from "./ui";
import Reveal from "./Reveal";
import AskButton from "./AskButton";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Icon.Mail },
    { label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github, icon: Icon.Github },
    { label: "LinkedIn", value: "Ribesh Pokharel", href: profile.linkedin, icon: Icon.Linkedin },
    { label: "Resume", value: "Download PDF", href: profile.resume, icon: Icon.Download },
  ];

  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="max-w-2xl font-display text-3xl leading-snug text-ink sm:text-4xl">
          Have a role or a project in mind? I&apos;d be glad to hear about it.
        </p>
        <p className="mt-4 max-w-xl text-lg text-muted">
          I&apos;m open to {profile.openTo.join(", ").replace(/, ([^,]*)$/, " and $1")} roles, and to freelance projects. Email is the quickest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-ink">
            <Icon.Mail width={16} height={16} /> Send an email
          </a>
          <AskButton label="Ask the assistant" question="Is Ribesh open to work or freelance?" />
        </div>

        {profile.freelance.available && (
          <div className="mt-10 max-w-2xl rounded-xl border border-line bg-surface p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-clay" aria-hidden />
              Available for freelance work
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Need something built? I take on small to mid-sized projects. Send a short description and a rough timeline and I&apos;ll reply with how I can help.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.freelance.services.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {links.map(({ label, value, href, icon: I }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 text-ink transition-colors hover:text-accent"
              >
                <I className="shrink-0 text-dim group-hover:text-accent" />
                <span className="w-20 shrink-0 text-sm text-dim">{label}</span>
                <span className="min-w-0 flex-1 truncate">{value}</span>
                <Icon.Arrow width={16} height={16} className="shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
