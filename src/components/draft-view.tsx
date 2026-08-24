import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { CaseDraft } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DraftView({ draft }: { draft: CaseDraft }) {
  function copyAll() {
    const text = serializeDraft(draft);
    void navigator.clipboard.writeText(text).then(
      () => toast.success("已複製全文"),
      () => toast.error("無法複製，請改用下載"),
    );
  }

  function download() {
    const blob = new Blob([serializeDraft(draft)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${draft.title}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article className="mx-auto max-w-3xl rounded-xl bg-paper p-6 shadow-[var(--shadow-border)] md:p-10">
      <p className="rounded-md bg-pending-fg px-3 py-2 text-xs leading-relaxed text-pending">
        {draft.disclaimer}
      </p>
      <h2 className="mt-6 font-serif text-2xl">{draft.title}</h2>
      <pre className="mt-4 whitespace-pre-wrap font-serif text-sm leading-relaxed">{draft.caption}</pre>
      <h3 className="mt-8 font-serif text-lg">答辯聲明</h3>
      <pre className="mt-2 whitespace-pre-wrap font-serif text-sm leading-relaxed">{draft.statement}</pre>
      <h3 className="mt-8 font-serif text-lg">答辯理由</h3>
      <div className="mt-3 space-y-6">
        {draft.sections.map((sec) => {
          const skipped = sec.heading.startsWith("未撰寫");
          return (
            <section
              key={sec.id}
              className={cn(skipped && "rounded-lg bg-gap-fg px-4 py-3")}
            >
              <h4 className={cn("font-medium", skipped && "text-gap")}>{sec.heading}</h4>
              <pre
                className={cn(
                  "mt-2 whitespace-pre-wrap font-serif text-sm leading-relaxed",
                  skipped ? "text-gap" : "text-ink",
                )}
              >
                {sec.body}
              </pre>
            </section>
          );
        })}
      </div>
      <pre className="mt-8 whitespace-pre-wrap font-serif text-sm leading-relaxed">{draft.closing}</pre>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={copyAll}>
          複製全文
        </Button>
        <Button type="button" onClick={download}>
          下載文字稿
        </Button>
      </div>
    </article>
  );
}

export function serializeDraft(draft: CaseDraft): string {
  return [
    "【內部初稿，非送件版本】",
    draft.disclaimer,
    "",
    draft.title,
    "",
    draft.caption,
    "",
    "答辯聲明",
    draft.statement,
    "",
    "答辯理由",
    ...draft.sections.flatMap((s) => ["", s.heading, s.body]),
    "",
    draft.closing,
  ].join("\n");
}
