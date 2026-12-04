// Deterministic formatting (same output on server and client, so no hydration mismatch).

const monthYear = new Intl.DateTimeFormat("en-AU", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatMonthYear(iso: string) {
  return monthYear.format(new Date(iso));
}

// Display names for repos whose GitHub names don't read well. Keys are lowercase.
const displayNames: Record<string, string> = {
  "itube_app": "iTube App",
  "news_app": "News App",
  "-lost-found-app": "Lost & Found App",
  "flappyblob": "FlappyBlob",
};

export function prettyRepoName(name: string) {
  const custom = displayNames[name.toLowerCase()];
  if (custom) return custom;
  return name
    .replace(/^[-_.]+/, "")
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Dart: "#00b4ab",
  Python: "#3572A5",
  Java: "#b07219",
  "C#": "#178600",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  ShaderLab: "#222c37",
  GAP: "#0000cc",
};

export function languageColor(lang: string | null) {
  return (lang && languageColors[lang]) || "#8b8b8b";
}

/** URL slug for a project page: /projects/<slug>. GitHub repo names are case-insensitive. */
export const repoSlug = (name: string) => name.toLowerCase();
export const projectHref = (name: string) => `/projects/${encodeURIComponent(repoSlug(name))}`;
