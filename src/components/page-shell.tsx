import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Shared `biisal(1)` column frame for /blog, /projects, and /tags.
 */
export function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <div className={cn("py-8 pb-[14vh]", className)}>{children}</div>
      <footer className="flex justify-between py-8 text-[13px] text-man-dim">
        <span>codeltix.com</span>
        <span>2026</span>
      </footer>
    </div>
  );
}
