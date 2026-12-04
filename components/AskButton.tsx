"use client";

import { Icon } from "./ui";

export function openChat(question?: string) {
  window.dispatchEvent(new CustomEvent("open-chat", { detail: question }));
}

export default function AskButton({ label = "Ask my assistant", question }: { label?: string; question?: string }) {
  return (
    <button
      type="button"
      onClick={() => openChat(question)}
      className="inline-flex items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm text-ink transition-colors hover:border-ink/40 hover:bg-ink/[0.03]"
    >
      <Icon.Chat width={16} height={16} /> {label}
    </button>
  );
}
