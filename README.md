# Ribesh Pokharel · Portfolio

Personal portfolio built with Next.js 16, React 19 and Tailwind CSS 4.

- **About, experience, skills, education, contact**: all content lives in [`lib/profile.ts`](lib/profile.ts).
- **Projects**: pulled live from GitHub ([`lib/github.ts`](lib/github.ts)), sorted newest activity first, so new public repos appear without a redeploy. Pages load from a saved copy, then the visitor's browser swaps in the current list ([`lib/live-repos.ts`](lib/live-repos.ts)). A repo with a website set on GitHub (**About → ⚙ → Website**) gets a "Visit site" button. To leave a repo off the site, add its name to `hiddenRepos` in [`lib/profile.ts`](lib/profile.ts). The home page shows the projects in `featuredRepos` first, then the most recently updated, six in all; `/projects` lists them all with language filters and search, and each project has its own page (`/projects/<repo-name>`) showing its README, languages and links.
- **Chat assistant**: answers questions and moves visitors around the site (scrolls to sections, opens projects).
  - With no setup it uses a built-in, free assistant ([`lib/chat-local.ts`](lib/chat-local.ts)).
  - Add an `ANTHROPIC_API_KEY` to switch to a Claude-powered assistant ([`app/api/chat/route.ts`](app/api/chat/route.ts)). If the API fails, it falls back to the built-in one.
- **Resume**: `public/Ribesh_Pokharel_Resume.pdf` (replace the file to update it).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy (free)

### Vercel (recommended)
1. Push this folder to a GitHub repo.
2. On https://vercel.com, choose **Add New → Project** and import the repo. No settings needed.
3. Optional: under **Settings → Environment Variables** add the values from `.env.example`, then redeploy.

### Netlify
1. Push to GitHub, then **Add new site → Import an existing project** on https://netlify.com.
2. Netlify detects Next.js automatically (build command `npm run build`).
3. Optional: add the environment variables under **Site configuration → Environment variables**.

## Environment variables (all optional)

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional. Overrides the live URL (`site` in `lib/profile.ts`) used for link previews and the sitemap, e.g. for a custom domain |
| `ANTHROPIC_API_KEY` | Turns on the Claude-powered chatbot (billed per use) |
| `CHAT_MODEL` | Model for the chatbot, default `claude-opus-5-5` |
| `GITHUB_TOKEN` | Recommended. Raises the GitHub API limit from 60 to 5,000 requests an hour, which project pages need (each one loads its README and languages). Use a fine-grained token with no extra permissions: public repos need none. |

The chat endpoint caps each visitor at 20 messages per 10 minutes and trims long conversations, to keep costs predictable.
