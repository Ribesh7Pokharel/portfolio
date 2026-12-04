import { cacheLife } from "next/cache";
import { isHiddenRepo, profile } from "./profile";
import type { Repo } from "./types";

type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
};

export function toRepo(r: GitHubRepo): Repo {
  return {
    id: r.id,
    name: r.name,
    fullName: r.full_name,
    description: r.description?.trim() || null,
    url: r.html_url,
    homepage: r.homepage?.trim() || null,
    language: r.language,
    stars: r.stargazers_count,
    forks: r.forks_count,
    fork: r.fork,
    archived: r.archived,
    topics: r.topics ?? [],
    defaultBranch: r.default_branch,
    createdAt: r.created_at,
    pushedAt: r.pushed_at,
  };
}

export function sortLatestFirst(repos: Repo[]): Repo[] {
  return [...repos].sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
}

/**
 * Public repos for the profile, newest activity first.
 * Cached on the server and refreshed every hour, so new repos and pushes
 * show up on the site automatically without a redeploy.
 */
function githubHeaders(accept = "application/vnd.github+json"): Record<string, string> {
  const headers: Record<string, string> = { Accept: accept, "X-GitHub-Api-Version": "2022-11-28" };
  // Optional: a token raises the rate limit from 60 to 5000 requests/hour.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(
    `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=pushed&type=owner`,
    { headers: githubHeaders() },
  );
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  const data = (await res.json()) as GitHubRepo[];
  return sortLatestFirst(data.map(toRepo).filter((r) => !isHiddenRepo(r.name)));
}

/** Never throws: an empty list tells the client to fetch from GitHub itself. */
export async function getReposSafe(): Promise<Repo[]> {
  try {
    return await getRepos();
  } catch (err) {
    console.error("Could not load GitHub repos:", err);
    return [];
  }
}

/** README as raw markdown, or null when the repo has none. Throws on other errors (e.g. rate limits), which are not cached. */
export async function getReadme(fullName: string): Promise<string | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`https://api.github.com/repos/${fullName}/readme`, { headers: githubHeaders("application/vnd.github.raw+json") });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub README responded ${res.status}`);
  const text = await res.text();
  return text.trim() ? text : null;
}

/** Bytes of code per language, largest first. */
export async function getLanguages(fullName: string): Promise<[string, number][]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`https://api.github.com/repos/${fullName}/languages`, { headers: githubHeaders() });
  if (!res.ok) throw new Error(`GitHub languages responded ${res.status}`);
  const data = (await res.json()) as Record<string, number>;
  return Object.entries(data).sort((a, b) => b[1] - a[1]);
}
