import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppHeader } from "@/components/app-header";
import { HostNotice } from "@/components/host-notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FORCE_LABEL, LEGAL_KB, retrieveLegal, type KnowledgeEntry } from "@/lib/knowledge";
import type { ForceStatus, KnowledgeKind } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/knowledge")({
  component: KnowledgePage,
});

const KIND_FILTERS: { id: KnowledgeKind | "all"; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "statute", label: "法規" },
  { id: "precedent", label: "教學要旨" },
  { id: "internal", label: "內部意見" },
];

type ForceFilter = "all" | "live" | "teaching" | "superseded";

const FORCE_FILTERS: { id: ForceFilter; label: string }[] = [
  { id: "all", label: "全部效力" },
  { id: "live", label: "仍有效" },
  { id: "teaching", label: "教學" },
  { id: "superseded", label: "已停止" },
];

function matchesForce(e: KnowledgeEntry, f: ForceFilter) {
  if (f === "all") return true;
  if (f === "live") return e.force === "in_force" || e.force === "internal_current";
  return e.force === f;
}

function forceBadge(force: ForceStatus) {
  if (force === "superseded") return "missing" as const;
  if (force === "teaching") return "warn" as const;
  if (force === "internal_current") return "info" as const;
  return "mapped" as const;
}

function KnowledgePage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<KnowledgeKind | "all">("all");
  const [force, setForce] = useState<ForceFilter>("all");
  const [active, setActive] = useState<KnowledgeEntry | null>(LEGAL_KB[0] ?? null);

  const list = useMemo(() => {
    const base = q.trim() ? retrieveLegal(q, 40) : LEGAL_KB;
    return base.filter((e) => (kind === "all" || e.kind === kind) && matchesForce(e, force));
  }, [q, kind, force]);

  return (
    <div className="min-h-dvh">
      <HostNotice />
      <AppHeader />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[320px_1fr]">
        <aside>
          <p className="text-[11px] tracking-[0.22em] text-muted-foreground">區塊 7</p>
          <h1 className="mt-1 font-serif text-3xl">法律知識庫</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Skill 5 只從這裡取法源。沒有的條文標涵蓋不足。教學要旨不是真實案號；已停止採用的內部意見（如 OP-04）不得寫進初稿。
          </p>
          <Input
            className="mt-4"
            placeholder="搜尋條文、爭點或關鍵字"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {KIND_FILTERS.map((f) => (
              <Button
                key={f.id}
                type="button"
                size="sm"
                variant={kind === f.id ? "default" : "outline"}
                onClick={() => setKind(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {FORCE_FILTERS.map((f) => (
              <Button
                key={f.id}
                type="button"
                size="sm"
                variant={force === f.id ? "default" : "outline"}
                onClick={() => setForce(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>
          <ul className="mt-4 max-h-[60vh] space-y-1 overflow-y-auto">
            {list.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => setActive(e)}
                  className={cn(
                    "w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-accent",
                    active?.id === e.id && "bg-primary text-primary-foreground hover:bg-primary",
                  )}
                >
                  <span className="block text-[10px] tracking-widest opacity-70">
                    {e.kind === "statute" ? "法規" : e.kind === "precedent" ? "要旨" : "內部"}
                    {" · "}
                    {FORCE_LABEL[e.force]}
                  </span>
                  {e.title}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        {active ? (
          <article className="rounded-xl bg-paper p-6 shadow-[var(--shadow-border)] md:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs text-muted-foreground">{active.citation}</p>
              <Badge variant={forceBadge(active.force)}>{FORCE_LABEL[active.force]}</Badge>
            </div>
            <h2 className="mt-2 font-serif text-2xl">{active.title}</h2>
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
              版本 {active.versionDate} · {active.versionNote}
            </p>
            <p className="mt-5 font-serif text-base leading-relaxed">{active.text}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {active.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            {active.force === "teaching" ? (
              <p className="mt-6 text-xs leading-relaxed text-pending">
                教學用擬製，不得作為裁判字號或判例引用。
              </p>
            ) : null}
            {active.force === "superseded" ? (
              <p className="mt-6 text-xs leading-relaxed text-gap">
                此則已停止採用，Skill 7 不會寫進初稿。
              </p>
            ) : null}
          </article>
        ) : (
          <p className="text-sm text-muted-foreground">沒有符合的條目。</p>
        )}
      </main>
    </div>
  );
}
