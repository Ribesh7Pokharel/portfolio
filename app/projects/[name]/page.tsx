import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import ProjectDetail from "@/components/ProjectDetail";
import ProjectFallback from "@/components/ProjectFallback";
import ReadmeClient from "@/components/ReadmeClient";
import ReadmeMarkdown, { NoReadme } from "@/components/ReadmeMarkdown";
import { getLanguages, getReadme, getRepos, getReposSafe } from "@/lib/github";
import { prettyRepoName, repoSlug } from "@/lib/format";
import { profile } from "@/lib/profile";

// Prerender a page for every project. Repos added later render on first visit.
export async function generateStaticParams() {
  const params = (await getReposSafe()).filter((r) => !r.fork).map((r) => ({ name: repoSlug(r.name) }));
  // Cache Components needs at least one param; the placeholder 404s.
  return params.length ? params : [{ name: "__placeholder__" }];
}

/** ok: false means GitHub couldn't be reached, as opposed to the repo not existing. */
async function findRepo(slug: string) {
  try {
    const repos = await getRepos();
    return { ok: true as const, repo: repos.find((r) => repoSlug(r.name) === repoSlug(slug)) ?? null };
  } catch {
    return { ok: false as const, repo: null };
  }
}

export async function generateMetadata({ params }: PageProps<"/projects/[name]">): Promise<Metadata> {
  const { name } = await params;
  const { repo } = await findRepo(decodeURIComponent(name));
  const title = `${repo ? prettyRepoName(repo.name) : "Project"} · ${profile.name}`;
  return { title, description: repo?.description ?? `A project by ${profile.name}.` };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[name]">) {
  const slug = decodeURIComponent((await params).name);
  const { ok, repo } = await findRepo(slug);

  if (!ok)
    return (
      <>
        <Nav current="projects" />
        <ProjectFallback slug={slug} username={profile.githubUsername} />
      </>
    );
  if (!repo) notFound();

  const [readme, languages] = await Promise.all([
    getReadme(repo.fullName).then(
      (text) => ({ ok: true as const, text }),
      () => ({ ok: false as const, text: null }),
    ),
    getLanguages(repo.fullName).catch(() => [] as [string, number][]),
  ]);

  return (
    <>
      <Nav current="projects" />
      <main>
        <ProjectDetail repo={repo} languages={languages}>
          {!readme.ok ? <ReadmeClient repo={repo} /> : readme.text ? <ReadmeMarkdown text={readme.text} repo={repo} /> : <NoReadme repo={repo} />}
        </ProjectDetail>
      </main>
    </>
  );
}
