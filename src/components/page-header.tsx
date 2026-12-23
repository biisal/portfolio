import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function PageHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex items-center justify-between py-8 text-[13px] text-man-dim",
        className
      )}
    >
      <div>{children}</div>
      <span className="inline-flex items-center gap-3">
        <a href="/" className="hover:text-man-bright">
          BIISAL(1)
        </a>
        <ThemeToggle />
      </span>
    </header>
  );
}
