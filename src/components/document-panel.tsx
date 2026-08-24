import { useRef } from "react";
import { FileUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DOC_KIND_LABEL, type CaseDocument, type DocKind } from "@/lib/types";
import { extractPdfText } from "@/lib/pdf";
import { cn } from "@/lib/utils";

const SLOTS: DocKind[] = ["judgment", "appeal", "pleading", "evidence"];

export function DocumentPanel({
  documents,
  onChange,
}: {
  documents: CaseDocument[];
  onChange: (docs: CaseDocument[]) => void;
}) {
  function upsert(kind: DocKind, patch: Partial<CaseDocument>) {
    const existing = documents.find((d) => d.kind === kind);
    if (existing) {
      onChange(documents.map((d) => (d.id === existing.id ? { ...existing, ...patch } : d)));
      return;
    }
    onChange([
      ...documents,
      {
        id: `doc-${kind}`,
        kind,
        name: patch.name ?? DOC_KIND_LABEL[kind],
        text: patch.text ?? "",
      },
    ]);
  }

  function remove(kind: DocKind) {
    onChange(documents.filter((d) => d.kind !== kind));
  }

  return (
    <div className="space-y-4">
      <p className="rounded-lg bg-pending-fg px-4 py-3 text-sm leading-relaxed text-pending">
        此預覽不得上傳公務、機密或真實當事人卷宗。請用示範或虛構資料。掃描 PDF
        抽不出文字時會明白告知，不會假裝讀過。
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        {SLOTS.map((kind) => {
          const doc = documents.find((d) => d.kind === kind);
          return (
            <DocSlot
              key={kind}
              kind={kind}
              doc={doc}
              required={kind === "judgment" || kind === "appeal"}
              onText={(text, name) => upsert(kind, { text, name: name ?? doc?.name })}
              onRemove={() => remove(kind)}
            />
          );
        })}
      </div>
    </div>
  );
}

function DocSlot({
  kind,
  doc,
  required,
  onText,
  onRemove,
}: {
  kind: DocKind;
  doc?: CaseDocument;
  required?: boolean;
  onText: (text: string, name?: string) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const filled = Boolean(doc?.text.trim());

  async function onFile(file: File) {
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      try {
        const text = await extractPdfText(file);
        onText(text, file.name);
      } catch (err) {
        onText(
          `（無法從「${file.name}」抽取文字：${err instanceof Error ? err.message : "請改貼純文字"}）`,
          file.name,
        );
      }
      return;
    }
    const text = await file.text();
    onText(text, file.name);
  }

  return (
    <section
      className={cn(
        "flex flex-col rounded-xl bg-card p-4 shadow-[var(--shadow-border)]",
        filled && "ring-1 ring-confirm/20",
      )}
    >
      <header className="mb-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-[10px] tracking-[0.16em] text-muted-foreground">
            {required ? "必要" : "建議"}
          </p>
          <h3 className="font-serif text-base">{DOC_KIND_LABEL[kind]}</h3>
        </div>
        <div className="flex gap-1">
          <input
            ref={inputRef}
            type="file"
            accept=".txt,.md,.text,.pdf,text/plain,application/pdf"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onFile(f);
              e.target.value = "";
            }}
          />
          <Button type="button" size="sm" variant="outline" onClick={() => inputRef.current?.click()}>
            <FileUp className="size-3.5" />
            上傳
          </Button>
          {filled ? (
            <Button type="button" size="icon" variant="ghost" onClick={onRemove} aria-label="清除">
              <Trash2 className="size-4" />
            </Button>
          ) : null}
        </div>
      </header>
      <Textarea
        value={doc?.text ?? ""}
        placeholder={`貼上${DOC_KIND_LABEL[kind]}全文。可加【第 1 頁】標記以便回溯頁碼。請勿貼真實卷宗。`}
        onChange={(e) => onText(e.target.value, doc?.name ?? DOC_KIND_LABEL[kind])}
        className="min-h-40 font-serif text-[13px] leading-relaxed"
      />
      <p className="mt-2 text-[11px] text-muted-foreground">
        {filled ? `${doc!.text.length.toLocaleString()} 字` : "尚未提供"}
        {doc?.name && filled ? ` · ${doc.name}` : ""}
      </p>
    </section>
  );
}
