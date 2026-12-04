"use client";

import { useRouter } from "next/navigation";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { localReply, suggestions } from "@/lib/chat-local";
import { prettyRepoName, projectHref } from "@/lib/format";
import { profile, sections } from "@/lib/profile";
import type { ChatMessage, Repo } from "@/lib/types";
import { Icon } from "./ui";

const FALLBACK_SIGNAL = "\u0000FALLBACK";
const MARKER = /\[\[(section|repo|link):([^\]]+)\]\]/g;

const greeting: ChatMessage = {
  role: "assistant",
  content: `Hi, I'm ${profile.firstName}'s assistant. Ask me about experience, skills or projects, or I can show you around the site.`,
};

type Action = { kind: "section" | "repo" | "link"; value: string };

function parse(content: string): { text: string; actions: Action[] } {
  const actions: Action[] = [];
  const text = content
    .replace(MARKER, (_m, kind: Action["kind"], value: string) => {
      actions.push({ kind, value: value.trim() });
      return "";
    })
    .replace(/[ \t]+\n/g, "\n")
    .trim();
  // Hide a marker that is still streaming in.
  return { text: text.replace(/\[\[[^\]]*$/, ""), actions };
}

// Minimal, safe formatting: **bold**, line breaks, bullets.
function renderText(text: string): ReactNode {
  return text.split("\n").map((line, i, arr) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
      p.startsWith("**") && p.endsWith("**") ? (
        <strong key={j} className="font-semibold text-ink">
          {p.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={j}>{p}</Fragment>
      ),
    );
    return (
      <Fragment key={i}>
        {parts}
        {i < arr.length - 1 && <br />}
      </Fragment>
    );
  });
}

export default function ChatWidget({ repos }: { repos: Repo[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const aiAvailable = useRef<boolean | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const setLast = (content: string) =>
    setMessages((m) => [...m.slice(0, -1), { role: "assistant", content }]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      setInput("");
      const history = [...messagesRef.current, { role: "user" as const, content: text }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setBusy(true);

      const answerLocally = async () => {
        await new Promise((r) => setTimeout(r, 350));
        setLast(localReply(text, repos));
      };

      try {
        if (aiAvailable.current === false) return await answerLocally();

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // Skip the canned greeting; the API expects the conversation to start with a user turn.
          body: JSON.stringify({ messages: history.slice(1) }),
        });

        if (res.headers.get("content-type")?.includes("application/json") && res.ok) {
          aiAvailable.current = false;
          return await answerLocally();
        }
        if (res.status === 429) {
          const { error } = await res.json().catch(() => ({ error: "" }));
          return setLast(error || "You're sending messages quickly. Please wait a moment.");
        }
        if (!res.ok || !res.body) return await answerLocally();

        aiAvailable.current = true;
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          if (acc.includes(FALLBACK_SIGNAL)) return await answerLocally();
          setLast(acc);
        }
        if (!acc.trim()) await answerLocally();
      } catch {
        await answerLocally();
      } finally {
        setBusy(false);
      }
    },
    [busy, repos],
  );

  // Other components can open the chat (and optionally ask a question).
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) send(q);
    };
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, [send]);

  const closeOnMobile = () => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  };

  const runAction = (a: Action) => {
    if (a.kind === "section") {
      // Sections live on the home page; from other pages, go there first.
      const el = window.location.pathname === "/" ? document.getElementById(a.value) : null;
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else router.push(a.value === "projects" ? "/projects" : `/#${a.value}`);
      closeOnMobile();
    } else if (a.kind === "repo") {
      router.push(projectHref(a.value));
      closeOnMobile();
    }
  };

  const actionLabel = (a: Action) => {
    if (a.kind === "section") return `Go to ${sections.find((s) => s.id === a.value)?.label ?? a.value}`;
    if (a.kind === "repo") return prettyRepoName(a.value);
    return a.value.split("|")[0];
  };

  const showSuggestions = messages.length <= 1 && !busy;

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-accent text-bg shadow-lg shadow-black/20 transition-colors hover:bg-ink sm:bottom-6 sm:right-6 ${
          open ? "h-14 w-14 justify-center max-sm:hidden" : "h-14 w-14 justify-center sm:w-auto sm:pl-4 sm:pr-5"
        }`}
      >
        {open ? (
          <Icon.Close width={22} height={22} />
        ) : (
          <>
            <Icon.Chat width={22} height={22} />
            <span className="hidden text-sm font-medium sm:inline">Ask about me</span>
          </>
        )}
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Chat with Ribesh's assistant"
        className={`fixed z-50 flex flex-col overflow-hidden border-line bg-surface shadow-2xl shadow-black/20 transition-all duration-300 max-sm:inset-0 sm:bottom-24 sm:right-6 sm:h-[min(620px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-2xl sm:border ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-line bg-surface-2/60 px-5 py-4">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-accent font-display text-xl text-bg">
            R
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-[#6fa37f]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink">Ribesh&apos;s assistant</p>
            <p className="text-xs text-dim">Ask about work, skills and projects</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink">
            <Icon.Close />
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
          {messages.map((m, i) => {
            if (m.role === "user")
              return (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-bg">{m.content}</p>
                </div>
              );
            const { text, actions } = parse(m.content);
            const typing = !text && busy && i === messages.length - 1;
            return (
              <div key={i} className="flex flex-col items-start gap-2">
                {typing ? (
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3.5" aria-label="Typing">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted" style={{ animation: `dot-bounce 1.2s ${d * 0.15}s infinite` }} />
                    ))}
                  </div>
                ) : (
                  text && <div className="max-w-[90%] rounded-2xl rounded-bl-md bg-surface-2 px-4 py-2.5 text-sm leading-relaxed text-ink">{renderText(text)}</div>
                )}
                {actions.length > 0 && (
                  <div className="flex max-w-[95%] flex-wrap gap-1.5">
                    {actions.map((a, j) =>
                      a.kind === "link" ? (
                        <a
                          key={j}
                          href={a.value.split("|")[1]}
                          target={a.value.includes("mailto:") ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-accent/40 px-3 py-1.5 text-xs text-accent transition-colors hover:bg-accent hover:text-bg"
                        >
                          {actionLabel(a)} <Icon.Arrow width={12} height={12} />
                        </a>
                      ) : (
                        <button
                          key={j}
                          type="button"
                          onClick={() => runAction(a)}
                          className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-3 py-1.5 text-xs text-ink transition-colors hover:border-accent/60"
                        >
                          {a.kind === "repo" && <Icon.Github width={12} height={12} />}
                          {actionLabel(a)}
                        </button>
                      ),
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {showSuggestions && (
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/60 hover:text-ink">
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-line p-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder="Ask anything about Ribesh…"
            aria-label="Your message"
            className="min-w-0 flex-1 rounded-full border border-line bg-bg px-4 py-3 text-[16px] text-ink placeholder:text-dim focus:border-accent/60 focus:outline-none sm:text-sm"
          />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-bg transition-opacity disabled:opacity-40">
            <Icon.Send />
          </button>
        </form>
      </div>
    </>
  );
}
