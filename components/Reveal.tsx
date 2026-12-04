import type { ReactNode } from "react";

// Scroll-reveal wrapper. The animation is pure CSS (see .reveal in globals.css).
export default function Reveal({ children, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
