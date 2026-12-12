import type { ReactNode } from "react";

export function ShimmerButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`shimmer-button ${className}`}>
      <span className="shimmer-spark" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </a>
  );
}
