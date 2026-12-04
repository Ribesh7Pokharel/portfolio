# Ribesh Pokharel · Portfolio

Personal portfolio built with Next.js 16, React 19 and Tailwind CSS 4.

- **About, experience, skills, education, contact**: all content lives in [`lib/profile.ts`](lib/profile.ts).
- **Projects**: pulled live from GitHub ([`lib/github.ts`](lib/github.ts)), sorted newest activity first, and refreshed every hour, so new repos appear without a redeploy. Visitors can filter by language, search, open a project to read its README on the page, or go to the repo or live demo.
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
| `NEXT_PUBLIC_SITE_URL` | Your live URL, used for link previews |
| `ANTHROPIC_API_KEY` | Turns on the Claude-powered chatbot (billed per use) |
| `CHAT_MODEL` | Model for the chatbot, default `claude-opus-5-5` |
| `GITHUB_TOKEN` | Raises the GitHub API rate limit |

The chat endpoint caps each visitor at 20 messages per 10 minutes and trims long conversations, to keep costs predictable.
