import { AlertTriangle, CircleAlert, Info } from "lucide-react";
import type { AlertItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AlertsList({
  alerts,
  compact,
}: {
  alerts: AlertItem[];
  compact?: boolean;
}) {
  if (alerts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">目前沒有缺件、矛盾或法源涵蓋提示。</p>
    );
  }
  return (
    <ul className={cn("grid gap-2", compact && "md:grid-cols-2")}>
      {alerts.map((a) => (
        <li
          key={a.id}
          className={cn(
            "flex gap-3 rounded-lg px-3 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]",
            a.severity === "block" && "bg-gap-fg",
            a.severity === "warn" && "bg-pending-fg",
            a.severity === "info" && "bg-card",
          )}
        >
          <span className="mt-0.5 shrink-0 text-muted-foreground">
            {a.severity === "block" ? (
              <CircleAlert className="size-4 text-gap" />
            ) : a.severity === "warn" ? (
              <AlertTriangle className="size-4 text-pending" />
            ) : (
              <Info className="size-4" />
            )}
          </span>
          <div>
            <p className="text-[10px] tracking-[0.14em] text-muted-foreground">
              {a.type === "missing_doc"
                ? "缺件"
                : a.type === "contradiction"
                  ? "矛盾"
                  : a.type === "coverage"
                    ? "法源涵蓋"
                    : "缺口"}
            </p>
            <p className="mt-0.5">{a.message}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
