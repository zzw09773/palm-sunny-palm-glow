import { useState } from "react";
import { AlertTriangle, CircleAlert, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatReviewTime, MIN_ACK_NOTE, openCaseBlocks } from "@/lib/gate";
import type { AlertItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AlertsList({
  alerts,
  compact,
  actor,
  onAck,
}: {
  alerts: AlertItem[];
  compact?: boolean;
  actor?: string;
  onAck?: (id: string, note: string) => void;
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
            a.severity === "block" && !a.ack && a.type !== "coverage" && "bg-gap-fg",
            a.severity === "block" && (a.ack || a.type === "coverage") && "bg-gap-fg/60",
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
          <div className="min-w-0 flex-1">
            <p className="text-[10px] tracking-[0.14em] text-muted-foreground">
              {a.type === "missing_doc"
                ? "缺件"
                : a.type === "contradiction"
                  ? "矛盾"
                  : a.type === "coverage"
                    ? "法源涵蓋"
                    : "缺口"}
              {a.severity === "block" && a.type !== "coverage" && !a.ack ? " · 阻擋" : ""}
              {a.ack ? " · 已知悉" : ""}
            </p>
            <p className="mt-0.5">{a.message}</p>
            {a.ack ? (
              <p className="mt-1 text-[11px] text-muted-foreground">
                {a.ack.actor} · {formatReviewTime(a.ack.at)} · {a.ack.note}
              </p>
            ) : null}
            {onAck && openCaseBlocks([a]).length > 0 ? (
              <AckRow actor={actor ?? ""} onAck={(note) => onAck(a.id, note)} />
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

function AckRow({ actor, onAck }: { actor: string; onAck: (note: string) => void }) {
  const [note, setNote] = useState("");
  const ready = actor.trim().length >= 2 && note.trim().length >= MIN_ACK_NOTE;
  return (
    <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
      <Input
        className="h-9"
        placeholder="知悉說明（必填，例如：已調原件／先分析）"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <Button
        type="button"
        size="sm"
        disabled={!ready}
        title={!actor.trim() ? "請先填簽署人" : "知悉並放行"}
        onClick={() => onAck(note)}
      >
        知悉並放行
      </Button>
    </div>
  );
}
