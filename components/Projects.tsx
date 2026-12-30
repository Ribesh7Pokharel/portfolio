import { getReposSafe } from "@/lib/github";
import { Section } from "./ui";
import HomeProjects from "./HomeProjects";

const intro = "My latest work, straight from GitHub. New projects show up here on their own.";

export default async function Projects() {
  return (
    <Section id="projects" title="Projects" intro={intro}>
      <HomeProjects initialRepos={await getReposSafe()} />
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
