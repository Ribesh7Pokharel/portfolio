"use client";

import { useEffect, useState } from "react";
import { isHiddenRepo, profile } from "./profile";
import type { Repo } from "./types";

// Same mapping as lib/github.ts, for requests made from the browser.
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

// Reused for a few minutes while moving between pages: GitHub allows each visitor 60 requests an hour.
const REUSE_MS = 5 * 60 * 1000;
let last: { at: number; repos: Promise<Repo[]> } | null = null;

function fetchLiveRepos(): Promise<Repo[]> {
  if (last && Date.now() - last.at < REUSE_MS) return last.repos;
  const repos = fetch(`https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=pushed&type=owner`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`GitHub API responded ${r.status}`))))
    .then((data: Record<string, unknown>[]) =>
      data.map(fromApi).filter((r) => !isHiddenRepo(r.name)).sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt)),
    );
  const entry = { at: Date.now(), repos };
  last = entry;
  // Don't hold on to a failure: the next page view tries again.
  repos.catch(() => {
    if (last === entry) last = null;
  });
  return repos;
}

/**
 * Starts with the server's list, which can be out of date, then swaps in the
 * current one from GitHub. If GitHub can't be reached, the server's list stays.
 */
export function useLiveRepos(initial: Repo[]) {
  const [live, setLive] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchLiveRepos().then(
      (repos) => active && setLive(repos),
      () => active && setFailed(true),
    );
    return () => {
      active = false;
    };
  }, []);

  return { repos: live ?? initial, failed };
}
