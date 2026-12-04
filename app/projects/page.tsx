import type { Metadata } from "next";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import ProjectsGrid from "@/components/ProjectsGrid";
import { getReposSafe } from "@/lib/github";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: `Projects · ${profile.name}`,
  description: `All of ${profile.name}'s public projects on GitHub, most recently updated first.`,
};

async function Grid() {
  const repos = await getReposSafe();
  return <ProjectsGrid initialRepos={repos} username={profile.githubUsername} />;
}

export default function ProjectsPage() {
  return (
    <>
      <Nav current="projects" />
      <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <h1 className="font-display text-5xl tracking-[-0.02em] text-ink sm:text-6xl">Projects</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Everything public on my GitHub, most recently updated first. Open a project to read about it, or go straight to the code.
        </p>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-xl border border-line bg-surface" />}>
            <Grid />
          </Suspense>
        </div>
      </main>
    </>
  );
}
