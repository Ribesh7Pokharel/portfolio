// A free, offline assistant used when no ANTHROPIC_API_KEY is configured
// (or the AI endpoint is unavailable). It answers from lib/profile.ts and the
// live GitHub repo list, and returns the same action markers the AI uses:
//   [[section:projects]]  [[repo:RepoName]]  [[link:Label|https://...]]

import { earlierRoles, education, experience, profile, skills, volunteer } from "./profile";
import { formatMonthYear, prettyRepoName } from "./format";
import type { Repo } from "./types";

type Intent = { keys: string[]; answer: (q: string, repos: Repo[]) => string };

const STOPWORDS = new Set(
  "a an and any are can did does do for from get has have he her his him how i in is it me my of on or show she some tell than that the their them they this to was what which who with you your all about see list give project projects repo repos repository github work works built build made make code apps app ribesh".split(" "),
);

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));

function repoLine(r: Repo) {
  const bits = [r.language, `updated ${formatMonthYear(r.pushedAt)}`].filter(Boolean).join(", ");
  const d = r.description && r.description.length > 90 ? `${r.description.slice(0, 87).trimEnd()}…` : r.description;
  return `• **${prettyRepoName(r.name)}** (${bits})${d ? `: ${d}` : ""} [[repo:${r.name}]]`;
}

function findRepos(q: string, repos: Repo[]) {
  const tokens = q.split(/[^a-z0-9#+]+/).filter((t) => t.length > 1 && !STOPWORDS.has(t));
  const techMap: Record<string, string[]> = {
    unity: ["unity", "game", "c#"],
    game: ["unity", "game"],
    android: ["android", "java"],
    java: ["java", "android"],
    react: ["react"],
    typescript: ["typescript"],
    javascript: ["javascript", "react"],
    flutter: ["flutter", "dart"],
    vr: ["vr", "ar"],
  };
  const wanted = new Set(tokens.flatMap((t) => techMap[t] ?? [t]));
  return repos.filter((r) => {
    const hay = `${r.name} ${r.description ?? ""} ${r.language ?? ""} ${r.topics.join(" ")}`.toLowerCase();
    return [...wanted].some((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\#]/g, "\\$&")}([^a-z0-9]|$)`).test(hay));
  });
}

const intents: Intent[] = [
  {
    keys: ["contact", "email", "hire", "reach", "get in touch", "message him", "message her", "message them", "connect", "linkedin"],
    answer: () =>
      `The best way to reach ${profile.firstName} is by email at **${profile.email}**. You can also connect on LinkedIn or GitHub.\n\n[[link:Email ${profile.firstName}|mailto:${profile.email}]] [[link:LinkedIn|${profile.linkedin}]] [[section:contact]]`,
  },
  {
    keys: ["resume", "cv", "download"],
    answer: () => `Here's ${profile.firstName}'s resume as a PDF.\n\n[[link:Download resume|${profile.resume}]]`,
  },
  {
    keys: ["latest", "recent", "newest", "working on", "currently building"],
    answer: (_q, repos) => {
      const top = repos.filter((r) => !r.fork).slice(0, 3);
      if (!top.length) return `You can see everything ${profile.firstName} is building on GitHub.\n\n[[link:Open GitHub|${profile.github}]]`;
      return `Most recent activity on GitHub:\n\n${top.map(repoLine).join("\n")}\n\nAt work, ${profile.firstName} is building ZumRides features in Flutter and the Zum website in Next.js.\n\n[[section:projects]]`;
    },
  },
  {
    keys: ["project", "repo", "github", "portfolio", "built", "build", "made", "work sample", "code"],
    answer: (q, repos) => {
      const own = repos.filter((r) => !r.fork);
      const matches = findRepos(q, own).slice(0, 5);
      if (matches.length)
        return `Here's what I found:\n\n${matches.map(repoLine).join("\n")}\n\n[[section:projects]]`;
      if (!own.length)
        return `${profile.firstName}'s projects are on GitHub.\n\n[[link:Open GitHub|${profile.github}]] [[section:projects]]`;
      return `${profile.firstName} has ${own.length} public projects on GitHub, newest first. A few highlights:\n\n${own
        .slice(0, 4)
        .map(repoLine)
        .join("\n")}\n\nPick one to open its page, or see the full list.\n\n[[section:projects]]`;
    },
  },
  {
    keys: ["zum", "does ribesh work", "ribesh work", "work now", "currently work", "current job", "current role", "where does he work", "where does she work", "where do they work", "where do you work", "job", "employer", "ride"],
    answer: () => {
      const e = experience[0];
      return `${profile.firstName} is an **${e.title} at ${e.company}** (${e.period}). The work covers features for the ZumRides ride-sharing app in Flutter with BLoC (auth flows, settings, payment options, onboarding) plus the company website in Next.js, TypeScript and Tailwind, including SEO work like structured data, Open Graph tags, sitemaps and new FAQ/Pricing pages.\n\n[[section:experience]]`;
    },
  },
  {
    keys: ["experience", "worked", "career", "intern", "vision verse", "background", "history", "roles"],
    answer: () =>
      `**Developer experience**\n${experience
        .map((e) => `• ${e.title}, ${e.company} (${e.period})`)
        .join("\n")}\n\n**Before tech**\n${earlierRoles
        .map((e) => `• ${e.title}, ${e.company} (${e.period})`)
        .join("\n")}\n\nEarlier roles in operations built a habit of using technology to fix real problems, such as writing digital SOPs and improving warehouse UI flows.\n\n[[section:experience]]`,
  },
  {
    keys: ["skill", "stack", "tech", "language", "framework", "know", "tools", "flutter", "react", "next", "dart", "vue"],
    answer: () =>
      `${skills
        .slice(0, 3)
        .map((s) => `**${s.group}:** ${s.items.join(", ")}`)
        .join("\n")}\n\nDay to day, ${profile.firstName} works in **Flutter (BLoC)** and **Next.js with TypeScript and Tailwind**.\n\n[[section:skills]]`,
  },
  {
    keys: ["study", "education", "degree", "university", "deakin", "college", "qualification"],
    answer: () =>
      `${education
        .map((e) => `• **${e.degree}**, ${e.school} (${e.period}). Key subjects: ${e.subjects.join(", ")}.`)
        .join("\n")}\n\n[[section:education]]`,
  },
  {
    keys: ["volunteer", "girls in tech", "community"],
    answer: () => `${profile.firstName} volunteered with **${volunteer.org}** (${volunteer.period}). ${volunteer.text}`,
  },
  {
    keys: ["where", "location", "based", "live", "nepal", "kathmandu", "relocat", "remote", "australia"],
    answer: () =>
      `${profile.firstName} is based in **${profile.location}**. ${profile.firstName} studied and worked in Melbourne, Australia for several years before that. For questions about relocation or remote work, email ${profile.email}.\n\n[[section:contact]]`,
  },
  {
    keys: ["freelanc", "contract", "gig", "side project", "my project", "my app", "my website", "build me", "build my", "for my business", "client"],
    answer: () =>
      `Yes, ${profile.firstName} takes on **freelance work**: ${profile.freelance.services.join(", ")}. Email with a short description of the project and a rough timeline.\n\n[[link:Email ${profile.firstName}|mailto:${profile.email}]] [[section:projects]]`,
  },
  {
    keys: ["available", "open to", "looking for", "role", "position", "opportunit", "hiring", "open to work"],
    answer: () =>
      `Yes, ${profile.firstName} is open to **${profile.openTo.join(", ")}** roles on a collaborative team, and to freelance projects (${profile.freelance.services.join(", ")}).\n\n[[link:Email ${profile.firstName}|mailto:${profile.email}]] [[link:Download resume|${profile.resume}]]`,
  },
  {
    keys: ["who", "about", "yourself", "himself", "herself", "themselves", "tell me", "introduce", "ribesh", "summary"],
    answer: () =>
      `${profile.about[0]}\n\n${profile.about[1]}\n\n[[section:about]] [[section:experience]]`,
  },
];

const navWords: Record<string, string> = {
  "go to about": "about",
  "go to experience": "experience",
  "go to skills": "skills",
  "go to projects": "projects",
  "go to education": "education",
  "go to contact": "contact",
};

export function localReply(question: string, repos: Repo[]): string {
  const q = question.toLowerCase().trim();

  for (const [phrase, id] of Object.entries(navWords)) if (q.includes(phrase)) return `Sure, taking you there. [[section:${id}]]`;

  if (/^(hi|hey|hello|yo|namaste|good (morning|afternoon|evening))\b/.test(q))
    return `Hi! I'm ${profile.firstName}'s assistant. I can tell you about ${profile.firstName}'s work, skills and projects, or take you to any part of the site. What would you like to know?`;
  if (has(q, ["thank", "cheers", "great", "awesome"])) return `Happy to help! Anything else you'd like to know about ${profile.firstName}?`;

  // Score intents by keyword hits so "flutter projects" lands on projects, not skills.
  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    const score = intent.keys.reduce((s, k) => s + (q.includes(k) ? k.length : 0), 0);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  if (best) return best.intent.answer(q, repos);

  const repoHit = findRepos(q, repos.filter((r) => !r.fork)).slice(0, 3);
  if (repoHit.length) return `These projects look related:\n\n${repoHit.map(repoLine).join("\n")}`;

  return `I'm not sure about that one, but I can tell you about ${profile.firstName}'s experience, skills, projects, education or how to get in touch. For anything else, email ${profile.email}.`;
}

export const suggestions = [
  "Who is Ribesh?",
  "What's Ribesh working on now?",
  "Show me the projects",
  "What's the tech stack?",
  "Open to work or freelance?",
  "How do I get in touch?",
];
