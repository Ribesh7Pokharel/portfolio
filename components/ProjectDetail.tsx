import Link from "next/link";
import type { ReactNode } from "react";
import type { Repo } from "@/lib/types";
import { formatMonthYear, languageColor, prettyRepoName } from "@/lib/format";
import { playUrl, visitUrl } from "@/lib/profile";
import { Icon } from "./ui";

// The project page body. Shared by the server page and its browser fallback.
export default function ProjectDetail({ repo, languages, children }: { repo: Repo; languages: [string, number][]; children: ReactNode }) {
  const totalBytes = languages.reduce((s, [, n]) => s + n, 0);
  const play = playUrl(repo.name);
  const site = visitUrl(repo.name);

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
        <span aria-hidden>←</span> All projects
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-dim">
          <span>Created {formatMonthYear(repo.createdAt)}</span>
          <span aria-hidden>·</span>
          <span>Updated {formatMonthYear(repo.pushedAt)}</span>
          {repo.stars > 0 && (
            <>
              <span aria-hidden>·</span>
              <span>★ {repo.stars}</span>
            </>
          )}
          {repo.fork && <span className="rounded bg-ink/5 px-2 py-0.5 text-muted">Fork</span>}
          {repo.archived && <span className="rounded bg-ink/5 px-2 py-0.5 text-muted">Archived</span>}
        </div>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-[-0.015em] text-ink sm:text-5xl">{prettyRepoName(repo.name)}</h1>
        {repo.description && <p className="mt-4 text-lg leading-relaxed text-muted">{repo.description}</p>}

        {repo.topics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {repo.topics.map((t) => (
              <span key={t} className="rounded bg-ink/[0.05] px-2 py-0.5 font-mono text-[11px] text-muted">
                {t}
              </span>
            ))}
          </div>
        )}

        {totalBytes > 0 && (
          <div className="mt-6">
            <div className="flex h-2 overflow-hidden rounded-full bg-ink/10">
              {languages.map(([l, n]) => (
                <span key={l} style={{ width: `${(n / totalBytes) * 100}%`, background: languageColor(l) }} />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              {languages.slice(0, 6).map(([l, n]) => (
                <span key={l} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: languageColor(l) }} />
                  {l} {((n / totalBytes) * 100).toFixed(1)}%
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          {play && (
            <a href={play} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-clay px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink">
              <Icon.Play width={16} height={16} /> Play now
            </a>
          )}
          {site && (
            <a href={site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-clay px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink">
              <Icon.Globe width={16} height={16} /> Visit site
            </a>
          )}
          <a href={repo.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink">
            <Icon.Github width={16} height={16} /> View on GitHub
          </a>
          {repo.homepage && !site && (
            <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-ink/20 px-5 py-2.5 text-sm text-ink hover:border-ink/40">
              <Icon.Globe width={16} height={16} /> Live demo
            </a>
          )}
        </div>
      </header>

      <div className="pt-8">{children}</div>
    </article>
  );
}
