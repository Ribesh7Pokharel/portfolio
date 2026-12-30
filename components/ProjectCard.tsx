import Link from "next/link";
import type { Repo } from "@/lib/types";
import { formatMonthYear, languageColor, prettyRepoName, projectHref } from "@/lib/format";
import { playUrl, visitUrl } from "@/lib/profile";
import { Icon } from "./ui";

export default function ProjectCard({ repo, latest = false }: { repo: Repo; latest?: boolean }) {
  const play = playUrl(repo.name);
  const site = visitUrl(repo.name);
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-ink/30">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-dim">Updated {formatMonthYear(repo.pushedAt)}</span>
        <div className="flex items-center gap-2">
          {latest && <span className="rounded bg-clay/10 px-2 py-0.5 text-[11px] font-medium text-clay">Latest</span>}
          {repo.fork && <span className="rounded bg-ink/5 px-2 py-0.5 text-[11px] text-muted">Fork</span>}
          {repo.archived && <span className="rounded bg-ink/5 px-2 py-0.5 text-[11px] text-muted">Archived</span>}
        </div>
      </div>

      <h3 className="mt-3 font-display text-2xl leading-snug text-ink group-hover:text-accent">
        {/* The whole card links to the project page; GitHub/live links sit above it. */}
        <Link href={projectHref(repo.name)} className="after:absolute after:inset-0 after:rounded-xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent">
          {prettyRepoName(repo.name)}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{repo.description ?? "Open to see the README and details."}</p>

      {repo.topics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((t) => (
            <span key={t} className="rounded bg-ink/[0.05] px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <div className="flex items-center gap-4 text-xs text-muted">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColor(repo.language) }} />
              {repo.language}
            </span>
          )}
          {repo.stars > 0 && (
            <span className="flex items-center gap-1">
              <Icon.Star width={14} height={14} /> {repo.stars}
            </span>
          )}
        </div>
        <div className="relative z-10 flex items-center gap-1">
          {play && (
            <a href={play} target="_blank" rel="noopener noreferrer" aria-label={`Play ${prettyRepoName(repo.name)} in your browser`} className="mr-1 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-bg transition-colors hover:bg-ink">
              <Icon.Play width={13} height={13} /> Play now
            </a>
          )}
          {site && (
            <a href={site} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${prettyRepoName(repo.name)} site`} className="mr-1 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-bg transition-colors hover:bg-ink">
              <Icon.Globe width={13} height={13} /> Visit site
            </a>
          )}
          {repo.homepage && !site && (
            <a href={repo.homepage} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${repo.name}`} className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-accent">
              <Icon.Globe width={17} height={17} />
            </a>
          )}
          <a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`${repo.name} on GitHub`} className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink">
            <Icon.Github width={17} height={17} />
          </a>
        </div>
      </div>
    </article>
  );
}
