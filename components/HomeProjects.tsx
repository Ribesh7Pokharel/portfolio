"use client";

import Link from "next/link";
import { useLiveRepos } from "@/lib/live-repos";
import { featuredRepos, profile } from "@/lib/profile";
import type { Repo } from "@/lib/types";
import { Icon } from "./ui";
import ProjectCard from "./ProjectCard";

const SHOWN = 6;

// Featured projects first, then the most recently updated, with a link to the full list.
export default function HomeProjects({ initialRepos }: { initialRepos: Repo[] }) {
  const repos = useLiveRepos(initialRepos).repos.filter((r) => !r.fork);
  const featured = featuredRepos.flatMap((name) => repos.filter((r) => r.name.toLowerCase() === name.toLowerCase()));
  const shown = [...featured, ...repos.filter((r) => !featured.includes(r))].slice(0, SHOWN);
  const latestId = repos[0]?.id;

  return (
    <>
      {repos.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface p-8 text-muted">
          Projects couldn&apos;t load right now.{" "}
          <Link href="/projects" className="text-accent underline underline-offset-4">
            Try the projects page
          </Link>{" "}
          or{" "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
            see them on GitHub
          </a>
          .
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {shown.map((r) => (
            <li key={r.id}>
              <ProjectCard repo={r} latest={r.id === latestId} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8">
        <Link href="/projects" className="inline-flex items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm text-ink transition-colors hover:border-ink/40">
          {repos.length > SHOWN ? `See all ${repos.length} projects` : "See all projects"} <Icon.Send width={16} height={16} />
        </Link>
      </div>
    </>
  );
}
