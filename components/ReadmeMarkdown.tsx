import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Repo } from "@/lib/types";

// Renders a repo README. Works on the server and in the browser.
export default function ReadmeMarkdown({ text, repo }: { text: string; repo: Repo }) {
  // Make relative links and images in the README point at GitHub.
  const rawBase = `https://raw.githubusercontent.com/${repo.fullName}/${repo.defaultBranch}/`;
  const blobBase = `${repo.url}/blob/${repo.defaultBranch}/`;
  const resolve = (url: string, isImage: boolean) => {
    if (/^(https?:|mailto:|#|data:)/i.test(url)) return defaultUrlTransform(url);
    const clean = url.replace(/^\.?\//, "");
    return defaultUrlTransform((isImage ? rawBase : blobBase) + clean);
  };

  return (
    <div className="prose-readme">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url, key) => resolve(url, key === "src")}
        components={{
          // The page title is the h1, so README headings move down one level.
          h1: ({ children }) => <h2 className="readme-h1">{children}</h2>,
          h2: ({ children }) => <h3 className="readme-h2">{children}</h3>,
          h3: ({ children }) => <h4>{children}</h4>,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt, width, height }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} width={width} height={height} loading="lazy" />,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export function NoReadme({ repo }: { repo: Repo }) {
  return (
    <p className="text-muted">
      This project doesn&apos;t have a README yet. Take a look at the code on{" "}
      <a href={repo.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
        GitHub
      </a>
      .
    </p>
  );
}

export function ReadmeSkeleton() {
  return (
    <div className="space-y-3" aria-label="Loading README">
      {[90, 75, 82, 60, 70].map((w) => (
        <div key={w} className="h-3 animate-pulse rounded bg-ink/10" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}
