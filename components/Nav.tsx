"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile, sections } from "@/lib/profile";
import { Icon } from "./ui";
import ThemeToggle from "./ThemeToggle";

const hrefFor = (id: string) => (id === "projects" ? "/projects" : `/#${id}`);

// Rendered by each page (not the layout), so `current` can mark the page's own item.
export default function Nav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(current ?? "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (current) return () => window.removeEventListener("scroll", onScroll);

    // On the home page, highlight the section in view.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [current]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-bg/90 backdrop-blur" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Link href="/" className="font-display text-xl tracking-[-0.01em] text-ink" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <Link
                href={hrefFor(s.id)}
                className={`text-sm underline-offset-[6px] transition-colors ${active === s.id ? "text-ink underline decoration-accent decoration-2" : "text-muted hover:text-ink"}`}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-md border border-ink/20 px-3.5 py-2 text-sm text-ink transition-colors hover:border-ink/40 sm:inline-flex"
          >
            <Icon.Download width={15} height={15} /> Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-4 md:hidden">
          <ul className="divide-y divide-line">
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={hrefFor(s.id)} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl text-ink">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg">
              <Icon.Download width={16} height={16} /> Resume
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-ink/20 px-5 py-3 text-sm">
              <Icon.Github width={16} height={16} /> GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
