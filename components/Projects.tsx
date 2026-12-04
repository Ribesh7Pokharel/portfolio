import { getReposSafe } from "@/lib/github";
import { profile } from "@/lib/profile";
import { Section } from "./ui";
import ProjectsGrid from "./ProjectsGrid";

const title = (
  <>
    Projects, <span className="italic text-accent-soft">live from GitHub.</span>
  </>
);
const intro = "Pulled straight from my GitHub and sorted by latest activity, so new work shows up here on its own. Open any project to read its README without leaving the page.";

export default async function Projects() {
  const repos = await getReposSafe();
  return (
    <Section id="projects" eyebrow="04 · Projects" title={title} intro={intro}>
      <ProjectsGrid initialRepos={repos} username={profile.githubUsername} />
    </Section>
  );
}

export function ProjectsSkeleton() {
  return (
    <Section id="projects" eyebrow="04 · Projects" title={title} intro={intro}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-56 animate-pulse rounded-3xl border border-line bg-surface" />
        ))}
      </div>
    </Section>
  );
}
