import Anthropic from "@anthropic-ai/sdk";
import { getReposSafe } from "@/lib/github";
import { formatMonthYear } from "@/lib/format";
import { earlierRoles, education, experience, playUrl, profile, sections, skills, volunteer } from "@/lib/profile";
import type { ChatMessage } from "@/lib/types";

// The AI assistant is optional. Without ANTHROPIC_API_KEY this route answers
// 503 { fallback: true } and the widget uses the built-in assistant instead.

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";
const MAX_TURNS = 12;
const MAX_CHARS = 1000;

// Best-effort per-IP limit (per server instance) to keep costs predictable.
const hits = new Map<string, { count: number; reset: number }>();
const LIMIT = 20; // messages
const WINDOW_MS = 10 * 60 * 1000; // per 10 minutes

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

async function systemPrompt() {
  const repos = (await getReposSafe()).filter((r) => !r.fork);
  const repoList = repos.length
    ? repos
        .map(
          (r) =>
            `- ${r.name} | ${r.language ?? "n/a"} | last updated ${formatMonthYear(r.pushedAt)}${r.homepage ? ` | live: ${r.homepage}` : ""}${playUrl(r.name) ? ` | play in browser: ${playUrl(r.name)}` : ""} | ${r.description ?? "no description"}`,
        )
        .join("\n")
    : "(GitHub list unavailable right now; point visitors to the GitHub profile.)";

  const exp = [...experience, ...earlierRoles]
    .map((e) => `### ${e.title}, ${e.company}, ${e.location} (${e.period})\n${e.points.map((p) => `- ${p}`).join("\n")}`)
    .join("\n\n");

  return `You are the assistant on ${profile.name}'s portfolio website. Visitors are mostly recruiters, hiring managers and other developers. Help them learn about ${profile.firstName} and find their way around the site.

How to answer:
- Be warm, concise and specific: usually 2-5 sentences or a short bullet list. Plain language, no hype.
- Only state facts found below. If you don't know something (salary, visa status, availability dates, references, opinions), say so and suggest emailing ${profile.email}.
- Refer to ${profile.firstName} by name. Pronouns are not stated, so avoid gendered pronouns; use the name or rephrase.
- Stay on topic. For unrelated requests, politely steer back to ${profile.firstName}'s work.
- Use **bold** sparingly. No headings, no tables.

Navigation markers: the site turns these into buttons, so add them whenever they help.
- [[section:ID]] scrolls to a section. Valid IDs: ${sections.map((s) => s.id).join(", ")}.
- [[repo:EXACT_REPO_NAME]] opens that project's page on the site (use names exactly as listed below).
- [[link:Label|URL]] for external links: email (mailto:${profile.email}), GitHub (${profile.github}), LinkedIn (${profile.linkedin}), resume (${profile.resume}), or a project's live URL.
Put markers at the end of the reply, separated by spaces.

# Profile
Name: ${profile.name}
Role: ${profile.role}
Location: ${profile.location}
Open to: ${profile.openTo.join(", ")} roles
Freelance: available for freelance projects: ${profile.freelance.services.join(", ")}
Email: ${profile.email}
About: ${profile.about.join(" ")}

# Experience
${exp}

# Skills
${skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join("\n")}

# Education
${education.map((e) => `- ${e.degree}, ${e.school}, ${e.location} (${e.period}). Subjects: ${e.subjects.join(", ")}`).join("\n")}

# Volunteering
${volunteer.org} (${volunteer.period}): ${volunteer.text}

# Other projects (from the resume, not all on GitHub)
- ZumRides mobile app UI contributions (Flutter, BLoC, Dart): production screens and components at Zum Private Ltd (private, company code).
- Community Assistance App (Figma, React concept): led UI/UX design in a group project.
- Banking System Program (C#, OOP): terminal banking app with login, deposit and balance features.

# Public GitHub repos, newest activity first
${repoList}`;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ fallback: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let messages: ChatMessage[];
  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    messages = (body.messages ?? [])
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    while (messages.length && messages[0].role !== "user") messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== "user") throw new Error("bad request");
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const client = new Anthropic();
  const system = await systemPrompt();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const response = client.beta.messages.stream({
          model: MODEL,
          max_tokens: 2048,
          // A short-answer chat: low effort keeps replies quick and cheap.
          output_config: { effort: "low" },
          // If the model declines a request, the API retries on a suitable fallback model.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          cache_control: { type: "ephemeral" },
          system,
          messages,
        });

        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(
            encoder.encode(`Sorry, I can't help with that. Feel free to ask about ${profile.firstName}'s work instead.`),
          );
        }
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) {
          console.error("Anthropic rate limit:", err.message);
        } else if (err instanceof Anthropic.APIError) {
          console.error("Anthropic API error:", err.status, err.message);
        } else {
          console.error("Chat stream error:", err);
        }
        // Signal the client to switch to the built-in assistant for this reply.
        controller.enqueue(encoder.encode("\u0000FALLBACK"));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
