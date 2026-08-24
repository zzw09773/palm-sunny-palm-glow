import { PIPELINE_STEPS } from "@/lib/pipeline";
import { cn } from "@/lib/utils";
import type { PipelineStatus } from "@/lib/types";

export function PipelineBoard({
  status,
  currentStep,
}: {
  status: PipelineStatus;
  currentStep: string;
}) {
  const currentIdx = PIPELINE_STEPS.findIndex((s) => s.id === currentStep);
  const reached = currentIdx >= 0 ? currentIdx : -1;

  return (
    <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {PIPELINE_STEPS.map((step, i) => {
        const done = reached > i || (status === "complete" && reached === i);
        const active = status === "running" && reached === i;
        return (
          <li
            key={step.id}
            className={cn(
              "rounded-lg border px-3 py-3 transition-colors",
              active && "border-primary bg-primary text-primary-foreground",
              done && !active && "border-confirm/30 bg-confirm/8",
              !done && !active && "border-border bg-card",
            )}
          >
            <p
              className={cn(
                "text-[10px] tracking-[0.16em]",
                active ? "text-primary-foreground/70" : "text-muted-foreground",
              )}
            >
              {step.group === "skill" ? step.skill : step.group === "gate" ? "HUMAN GATE" : "AGENT"}
              <span className="ml-2 tabular-nums">{step.id}</span>
            </p>
            <p className="mt-1 text-sm font-medium">{step.label}</p>
          </li>
        );
      })}
    </ol>
  );
}
