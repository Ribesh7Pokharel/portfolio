import Link from "next/link";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-5 pb-24 pt-36 sm:px-8">
        <h1 className="font-display text-5xl text-ink">Page not found</h1>
        <p className="mt-4 text-lg text-muted">That page doesn&apos;t exist, or the project may have been renamed.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-ink">
            Go home
          </Link>
          <Link href="/projects" className="rounded-md border border-ink/20 px-5 py-3 text-sm text-ink hover:border-ink/40">
            See all projects
          </Link>
        </div>
      </main>
    </>
  );
}
