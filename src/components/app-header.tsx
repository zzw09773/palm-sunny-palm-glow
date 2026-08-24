import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function AppHeader({
  compact,
  trailing,
}: {
  compact?: boolean;
  trailing?: ReactNode;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-sm",
        compact ? "px-4 py-3" : "px-5 py-4 md:px-8",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5">
          <Mark />
          <span className="font-serif text-xl tracking-tight text-ink">對照台</span>
          <span className="hidden text-[11px] tracking-[0.18em] text-muted-foreground sm:inline">
            二審爭點工作台
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/knowledge"
            className="inline-flex h-11 items-center px-2 text-sm text-muted-foreground hover:text-foreground"
          >
            知識庫
          </Link>
          {trailing}
        </div>
      </div>
    </header>
  );
}

export function Mark() {
  return (
    <span
      aria-hidden
      className="inline-grid size-7 grid-cols-2 overflow-hidden rounded-sm bg-rule"
    >
      <span className="bg-primary" />
      <span className="bg-paper" />
      <span className="bg-paper" />
      <span className="bg-destructive" />
    </span>
  );
}
