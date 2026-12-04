"use client";

import { useEffect, useState } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Repo } from "@/lib/types";
import { formatMonthYear, languageColor, prettyRepoName } from "@/lib/format";
import { Icon } from "./ui";

type State = { status: "loading" } | { status: "ok"; text: string } | { status: "none" };

export default function ProjectModal({ repo, onClose }: { repo: Repo; onClose: () => void }) {
  const [readme, setReadme] = useState<State>({ status: "loading" });
  const [languages, setLanguages] = useState<[string, number][]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${repo.fullName}/readme`, {
      headers: { Accept: "application/vnd.github.raw+json" },
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((text) => setReadme(text.trim() ? { status: "ok", text } : { status: "none" }))
      .catch((e) => {
        if (e?.name !== "AbortError") setReadme({ status: "none" });
      });

    fetch(`https://api.github.com/repos/${repo.fullName}/languages`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : {}))
      .then((data: Record<string, number>) => setLanguages(Object.entries(data).sort((a, b) => b[1] - a[1])))
      .catch(() => {});

    return () => ctrl.abort();
  }, [repo.fullName]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Make relative links and images in the README point at GitHub.
  const rawBase = `https://raw.githubusercontent.com/${repo.fullName}/${repo.defaultBranch}/`;
  const blobBase = `${repo.url}/blob/${repo.defaultBranch}/`;
  const resolve = (url: string, isImage: boolean) => {
    if (/^(https?:|mailto:|#|data:)/i.test(url)) return defaultUrlTransform(url);
    const clean = url.replace(/^\.?\//, "");
    return defaultUrlTransform((isImage ? rawBase : blobBase) + clean);
  };

  const totalBytes = languages.reduce((s, [, n]) => s + n, 0);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl">
        <header className="border-b border-line p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Project</p>
              <h3 id="project-title" className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {prettyRepoName(repo.name)}
              </h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted hover:text-ink">
              <Icon.Close />
            </button>
          </div>
          {repo.description && <p className="mt-3 text-muted">{repo.description}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
            <span>Created {formatMonthYear(repo.createdAt)}</span>
            <span>Updated {formatMonthYear(repo.pushedAt)}</span>
            {repo.stars > 0 && <span>★ {repo.stars}</span>}
          </div>

          {totalBytes > 0 && (
            <div className="mt-4">
              <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
                {languages.map(([l, n]) => (
                  <span key={l} style={{ width: `${(n / totalBytes) * 100}%`, background: languageColor(l) }} />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                {languages.slice(0, 5).map(([l, n]) => (
                  <span key={l} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: languageColor(l) }} />
                    {l} {((n / totalBytes) * 100).toFixed(1)}%
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg">
              <Icon.Github width={16} height={16} /> View on GitHub
            </a>
            {repo.homepage && (
              <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink hover:border-mint/50">
                <Icon.Globe width={16} height={16} /> Live demo
              </a>
            )}
          </div>
        </header>

        <div className="overflow-y-auto p-6 sm:p-8">
          {readme.status === "loading" && (
            <div className="space-y-3">
              {[90, 75, 82, 60].map((w) => (
                <div key={w} className="h-3 animate-pulse rounded bg-white/5" style={{ width: `${w}%` }} />
              ))}
            </div>
          )}
          {readme.status === "none" && (
            <p className="text-muted">
              This project doesn&apos;t have a README yet. Take a look at the code on{" "}
              <a href={repo.url} target="_blank" rel="noopener noreferrer" className="text-accent-soft underline underline-offset-4">
                GitHub
              </a>
              .
            </p>
          )}
          {readme.status === "ok" && (
            <div className="prose-readme">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                urlTransform={(url, key) => resolve(url, key === "src")}
                components={{
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  ),
                  // eslint-disable-next-line @next/next/no-img-element
                  img: ({ src, alt, width, height }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} width={width} height={height} loading="lazy" />,
                }}
              >
                {readme.text}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
