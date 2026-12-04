export type Repo = {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  topics: string[];
  defaultBranch: string;
  createdAt: string;
  pushedAt: string;
};

export type ChatMessage = { role: "user" | "assistant"; content: string };
