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
      className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-6 py-3.5 text-sm text-ink transition-colors hover:border-accent/50 hover:bg-white/[0.06]"
    >
      <Icon.Chat width={16} height={16} /> {label}
    </button>
  );
}
