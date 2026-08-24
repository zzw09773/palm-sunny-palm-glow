import { Badge } from "@/components/ui/badge";
import { FORCE_LABEL, sourceToCitation } from "@/lib/knowledge";
import type { Citation, CoverageLevel, IssueStrength, RowAdvice } from "@/lib/types";
import { cn } from "@/lib/utils";

const STRENGTH: Record<IssueStrength, { label: string; variant: "mapped" | "warn" | "missing" | "outline" }> = {
  strong: { label: "相對有據", variant: "mapped" },
  medium: { label: "互有攻防", variant: "warn" },
  weak: { label: "較弱", variant: "missing" },
  unclear: { label: "待確認", variant: "outline" },
};

const COVER: Record<CoverageLevel, { label: string; variant: "mapped" | "warn" | "missing" }> = {
  ok: { label: "法源足夠", variant: "mapped" },
  thin: { label: "法源偏薄", variant: "warn" },
  insufficient: { label: "涵蓋不足，未完成分析", variant: "missing" },
};

export function AdviceBand({
  advice,
  onCite,
}: {
  advice: RowAdvice;
  onCite: (citation: Citation, caption: string) => void;
}) {
  const s = STRENGTH[advice.strength];
  const c = COVER[advice.coverage ?? "ok"];
  return (
    <div
      className={cn(
        "space-y-2 rounded-lg px-3 py-3",
        advice.coverage === "insufficient" ? "bg-gap-fg" : "bg-muted/50",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] tracking-widest text-muted-foreground">AI 建議（供參考）</span>
        <Badge variant={c.variant}>{c.label}</Badge>
        {advice.coverage !== "insufficient" ? <Badge variant={s.variant}>{s.label}</Badge> : null}
      </div>
      <p className="text-sm leading-relaxed">{advice.strategy}</p>
      {advice.risks.length > 0 ? (
        <ul className="space-y-0.5 text-xs text-muted-foreground">
          {advice.risks.map((r) => (
            <li key={r}>風險：{r}</li>
          ))}
        </ul>
      ) : null}
      {advice.sources.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {advice.sources.map((src) => (
            <button
              key={src.entryId}
              type="button"
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] underline-offset-2 hover:underline",
                src.citeClass === "binding" && "bg-primary/8 text-primary",
                src.citeClass === "internal" && "bg-card text-muted-foreground shadow-[var(--shadow-border)]",
                src.citeClass === "teaching" && "bg-pending/10 text-pending",
                src.citeClass === "do_not_cite" && "bg-gap-fg text-gap",
              )}
              onClick={() => onCite(sourceToCitation(src), src.title)}
            >
              {src.title}
              <span className="ml-1 opacity-70">{FORCE_LABEL[src.force]}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
