import type { MetadataRoute } from "next";
import { getReposSafe } from "@/lib/github";
import { projectHref } from "@/lib/format";

const site = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Lets search engines find the home page, the project list and every project page.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repos = (await getReposSafe()).filter((r) => !r.fork);
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/projects`, changeFrequency: "weekly", priority: 0.8 },
    ...repos.map((r) => ({ url: `${site}${projectHref(r.name)}`, lastModified: r.pushedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
