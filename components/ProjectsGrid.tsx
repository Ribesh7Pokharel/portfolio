"use client";

import { useEffect, useMemo, useState } from "react";
import type { Repo } from "@/lib/types";
import { languageColor } from "@/lib/format";
import { isHiddenRepo } from "@/lib/profile";
import { Icon } from "./ui";
import ProjectCard from "./ProjectCard";

const PAGE = 12;

// Same mapping as lib/github.ts, for the browser fallback fetch.
export function fromApi(r: Record<string, unknown>): Repo {
  const g = r as {
    id: number; name: string; full_name: string; description: string | null; html_url: string; homepage: string | null;
    language: string | null; stargazers_count: number; forks_count: number; fork: boolean; archived: boolean;
    topics?: string[]; default_branch: string; created_at: string; pushed_at: string;
  };
  return {
    id: g.id, name: g.name, fullName: g.full_name, description: g.description?.trim() || null, url: g.html_url,
    homepage: g.homepage?.trim() || null, language: g.language, stars: g.stargazers_count, forks: g.forks_count,
    fork: g.fork, archived: g.archived, topics: g.topics ?? [], defaultBranch: g.default_branch,
    createdAt: g.created_at, pushedAt: g.pushed_at,
  };
}

export default function ProjectsGrid({ initialRepos, username }: { initialRepos: Repo[]; username: string }) {
  const [repos, setRepos] = useState<Repo[]>(initialRepos);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("All");
  const [showForks, setShowForks] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  // If the server couldn't reach GitHub, try from the browser.
  useEffect(() => {
    if (initialRepos.length) return;
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed&type=owner`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Record<string, unknown>[]) =>
        setRepos(data.map(fromApi).filter((r) => !isHiddenRepo(r.name)).sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt))),
      )
      .catch(() => setFailed(true));
  }, [initialRepos.length, username]);

  const base = useMemo(() => repos.filter((r) => showForks || !r.fork), [repos, showForks]);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    base.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
    return ["All", ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l)];
  }, [base]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return base.filter((r) => {
      if (lang !== "All" && r.language !== lang) return false;
      if (!q) return true;
      return `${r.name} ${r.description ?? ""} ${r.topics.join(" ")} ${r.language ?? ""}`.toLowerCase().includes(q);
    });
  }, [base, lang, query]);

  const visible = filtered.slice(0, limit);

  if (failed && !repos.length) {
    return (
      <div className="rounded-xl border border-line bg-surface p-10 text-center">
        <p className="text-muted">GitHub is taking a breather right now.</p>
        <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg">
          <Icon.Github width={16} height={16} /> See projects on GitHub
        </a>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {languages.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLang(l);
                setLimit(PAGE);
              }}
              className={`shrink-0 rounded-md border px-3.5 py-1.5 text-sm transition-colors ${
                lang === l ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              {l !== "All" && <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: languageColor(l) }} />}
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <span className="sr-only">Search projects</span>
            <Icon.Search width={16} height={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder="Search projects"
              className="w-full rounded-md border border-line bg-surface py-2 pl-10 pr-4 text-sm text-ink placeholder:text-dim focus:border-accent/60 focus:outline-none"
            />
          </label>
          <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-muted">
            <input type="checkbox" checked={showForks} onChange={(e) => setShowForks(e.target.checked)} className="h-4 w-4 accent-accent" />
            Forks
          </label>
        </div>
      </div>

      {!repos.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-52 animate-pulse rounded-xl border border-line bg-surface" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface p-10 text-center text-muted">No projects match that search.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r, i) => (
            <li key={r.id}>
              <ProjectCard repo={r} latest={i === 0 && lang === "All" && !query} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {filtered.length > limit && (
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="rounded-md border border-ink/20 px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink/40">
            Show more ({filtered.length - limit})
          </button>
        )}
        <a href={`https://github.com/${username}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-muted transition-colors hover:text-ink">
          <Icon.Github width={16} height={16} /> All repositories on GitHub <Icon.Arrow width={14} height={14} />
        </a>
      </div>
    </>
  );
}
