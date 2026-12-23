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
}) {
  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <div className={cn("pb-[14vh]", className)}>{children}</div>
    </div>
  );
}
