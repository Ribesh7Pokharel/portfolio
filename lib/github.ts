import { cacheLife } from "next/cache";
import { profile } from "./profile";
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
export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("hours");

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional: a token raises the rate limit from 60 to 5000 requests/hour.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const res = await fetch(
    `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=pushed&type=owner`,
    { headers },
  );
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  const data = (await res.json()) as GitHubRepo[];
  return sortLatestFirst(data.map(toRepo));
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
