"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Repo } from "@/lib/types";
import { fromApi } from "@/lib/live-repos";
import { isHiddenRepo } from "@/lib/profile";
import ProjectDetail from "./ProjectDetail";
import ReadmeClient from "./ReadmeClient";
import { ReadmeSkeleton } from "./ReadmeMarkdown";

// Used when the server couldn't reach GitHub: load the project from the browser instead.
export default function ProjectFallback({ slug, username }: { slug: string; username: string }) {
  const [state, setState] = useState<{ repo: Repo; languages: [string, number][] } | "loading" | "missing">("loading");

  useEffect(() => {
    const base = `https://api.github.com/repos/${username}/${encodeURIComponent(slug)}`;
    Promise.all([
      fetch(base).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`${base}/languages`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
    ])
      .then(([raw, langs]: [Record<string, unknown>, Record<string, number>]) => {
        const repo = fromApi(raw);
        if (isHiddenRepo(repo.name)) return setState("missing");
        setState({ repo, languages: Object.entries(langs).sort((a, b) => b[1] - a[1]) });
      })
      .catch(() => setState("missing"));
  }, [slug, username]);

  if (state === "loading")
    return (
      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-32 sm:px-8">
        <ReadmeSkeleton />
      </main>
    );
  if (state === "missing")
    return (
      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-32 sm:px-8">
        <p className="text-muted">
          This project couldn&apos;t be loaded.{" "}
          <Link href="/projects" className="text-accent underline underline-offset-4">
            Back to all projects
          </Link>
        </p>
      </main>
    );
  return (
    <main>
      <ProjectDetail repo={state.repo} languages={state.languages}>
        <ReadmeClient repo={state.repo} />
      </ProjectDetail>
    </main>
  );
}
