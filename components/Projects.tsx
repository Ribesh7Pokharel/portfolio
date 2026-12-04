import Link from "next/link";
import { getReposSafe } from "@/lib/github";
import { featuredRepos, profile } from "@/lib/profile";
import { Icon, Section } from "./ui";
import ProjectCard from "./ProjectCard";

const SHOWN = 6;
const intro = "My latest work, straight from GitHub. New projects show up here on their own.";

// Home page: featured projects first, then the most recently updated, with a link to the full list.
export default async function Projects() {
  const repos = (await getReposSafe()).filter((r) => !r.fork);
  const featured = featuredRepos.flatMap((name) => repos.filter((r) => r.name.toLowerCase() === name.toLowerCase()));
  const shown = [...featured, ...repos.filter((r) => !featured.includes(r))].slice(0, SHOWN);
  const latestId = repos[0]?.id;

  return (
    <Section id="projects" title="Projects" intro={intro}>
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
    </Section>
  );
}

export function ProjectsSkeleton() {
  return (
    <Section id="projects" title="Projects" intro={intro}>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-52 animate-pulse rounded-xl border border-line bg-surface" />
        ))}
      </div>
    </Section>
  );
}
