"use client";

import { useEffect, useState } from "react";
import type { Repo } from "@/lib/types";
import ReadmeMarkdown, { NoReadme, ReadmeSkeleton } from "./ReadmeMarkdown";

type State = { status: "loading" } | { status: "ok"; text: string } | { status: "none" };

// Browser fallback, used when the server couldn't reach GitHub (for example, rate limits).
export default function ReadmeClient({ repo }: { repo: Repo }) {
  const [readme, setReadme] = useState<State>({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${repo.fullName}/readme`, { headers: { Accept: "application/vnd.github.raw+json" }, signal: ctrl.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((text) => setReadme(text.trim() ? { status: "ok", text } : { status: "none" }))
      .catch((e) => {
        if (e?.name !== "AbortError") setReadme({ status: "none" });
      });
    return () => ctrl.abort();
  }, [repo.fullName]);

  if (readme.status === "loading") return <ReadmeSkeleton />;
  if (readme.status === "none") return <NoReadme repo={repo} />;
  return <ReadmeMarkdown text={readme.text} repo={repo} />;
}
