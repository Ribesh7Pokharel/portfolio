"use client";

import { Icon } from "./ui";

// The theme lives on <html data-theme>, set before paint by the script in app/layout.tsx.
// CSS picks the icon, so the button looks right before and after hydration.
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      className={`grid h-10 w-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-ink/30 hover:text-ink ${className}`}
    >
      <Icon.Moon className="[[data-theme=dark]_&]:hidden" />
      <Icon.Sun className="hidden [[data-theme=dark]_&]:block" />
    </button>
  );
}
