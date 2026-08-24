import { BookOpen, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FORCE_LABEL, getKnowledge, knowledgeAsDocuments } from "@/lib/knowledge";
import { surroundingContext } from "@/lib/pages";
import type { CaseDocument, Citation } from "@/lib/types";

export function CitationBody({
  citation,
  documents,
  caption,
}: {
  citation: Citation;
  documents: CaseDocument[];
  caption?: string;
}) {
  const kb = getKnowledge(citation.docId);
  const catalog = [...documents, ...knowledgeAsDocuments()];
  const doc = catalog.find((d) => d.id === citation.docId);
  const context = doc ? surroundingContext(doc.text, citation.excerpt, 110) : citation.excerpt;
  const highlight = citation.excerpt.replace(/\s+/g, " ").trim();
  const pieces = splitHighlight(context, highlight);

  return (
    <div className="space-y-3">
      {caption ? (
        <p className="text-sm font-medium text-foreground">{caption}</p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {kb ? <BookOpen className="size-3.5" /> : <FileText className="size-3.5" />}
        <span>{citation.docName}</span>
        {kb ? (
          <Badge variant={kb.force === "superseded" ? "missing" : kb.force === "teaching" ? "warn" : "mapped"}>
            {FORCE_LABEL[kb.force]}
          </Badge>
        ) : (
          <Badge variant="outline">第 {citation.page} 頁</Badge>
        )}
      </div>
      {kb ? (
        <p className="text-[11px] text-muted-foreground">
          {kb.citation} · 版本 {kb.versionDate} · {kb.versionNote}
        </p>
      ) : null}
      <blockquote className="rounded-lg bg-paper px-4 py-3 font-serif text-sm leading-relaxed text-ink shadow-[var(--shadow-border)]">
        {pieces.map((p, i) =>
          p.hit ? (
            <mark key={i} className="bg-pending/20 text-ink">
              {p.text}
            </mark>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </blockquote>
      <p className="text-[11px] text-muted-foreground">
        {kb
          ? kb.force === "teaching"
            ? "教學用擬製，不得作為裁判字號或判例引用。"
            : kb.force === "superseded"
              ? "此則已停止採用，不得寫進初稿。"
              : "法源只來自知識庫既有條文。沒有登錄的條號不會出現。"
          : "摘錄必須能在原文定位。若無法對上，系統會改標「待確認」。"}
      </p>
    </div>
  );
}

function splitHighlight(context: string, excerpt: string): { text: string; hit: boolean }[] {
  if (!excerpt) return [{ text: context, hit: false }];
  const idx = context.indexOf(excerpt);
  if (idx < 0) return [{ text: context, hit: false }];
  return [
    { text: context.slice(0, idx), hit: false },
    { text: excerpt, hit: true },
    { text: context.slice(idx + excerpt.length), hit: false },
  ].filter((p) => p.text);
}
